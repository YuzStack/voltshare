import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import type { ActivityLog } from '../../../types/telemetry';

export function useActivityLogs() {
  return useQuery<ActivityLog[]>({
    queryKey: ['activityLogs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20); // Pull the last 20 events for the audit list

      if (error) throw error;
      return data || [];
    },
  });
}
