import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

import { supabase } from '../../../lib/supabase';

export function useToggleRelay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      flatId,
      currentStatus,
    }: {
      flatId: string;
      currentStatus: boolean;
    }) => {
      const { data, error } = await supabase
        .from('flats')
        .update({ relay_status: !currentStatus })
        .eq('id', flatId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: data => {
      // Force refresh the flats query cache so the UI updates immediately
      queryClient.invalidateQueries({ queryKey: ['flats'] });

      if (data.relay_status) {
        toast.success(`${data.flat_name} power grid reconnected successfully.`);
      } else {
        toast.error(`${data.flat_name} power grid remotely disconnected.`);
      }
    },
    onError: (error: any) => {
      toast.error(`Relay structural failure: ${error.message}`);
    },
  });
}
