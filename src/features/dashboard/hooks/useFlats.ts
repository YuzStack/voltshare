import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import type { Flat } from '../../../types/telemetry';

export function useFlats() {
  return useQuery<Flat[]>({
    queryKey: ['flats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flats')
        .select('*')
        .order('flat_name', { ascending: true });

      if (error) throw error;
      return data || [];
    },
  });
}
