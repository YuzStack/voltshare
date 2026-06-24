import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import type { SystemSettings } from '../../../types/telemetry';

export function useSystemSettings() {
  return useQuery<SystemSettings>({
    queryKey: ['systemSettings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('system_settings')
        .select('*')
        .eq('id', 1)
        .single();

      if (error) throw error;
      return data;
    },
  });
}
