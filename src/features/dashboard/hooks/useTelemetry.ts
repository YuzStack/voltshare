import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { supabase } from '../../../lib/supabase';
import type { TelemetryLog } from '../../../types/telemetry';

export function useTelemetry(flatId: string) {
  const queryClient = useQueryClient();
  const queryKey = ['telemetry', flatId];

  // 1. Fetch the latest baseline log from the database
  const {
    data: latestLog,
    isLoading,
    error,
  } = useQuery<TelemetryLog | null>({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('telemetry_logs')
        .select('*')
        .eq('flat_id', flatId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
  });

  // 2. Listen to incoming inserts from the ESP32 in real-time
  useEffect(() => {
    if (!flatId) return;

    const channel = supabase
      .channel(`live-telemetry-${flatId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'telemetry_logs',
          filter: `flat_id=eq.${flatId}`,
        },
        payload => {
          // Instantly update the TanStack Query cache with the fresh hardware data
          queryClient.setQueryData(queryKey, payload.new as TelemetryLog);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [flatId, queryClient, queryKey]);

  return { latestLog, isLoading, error };
}
