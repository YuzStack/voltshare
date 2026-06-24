import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import { toast } from 'react-hot-toast';

export function useUpdateTariff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      newTariff,
      adminEmail,
    }: {
      newTariff: number;
      adminEmail: string;
    }) => {
      // 1. Update the master tariff
      const { error: settingsError } = await supabase
        .from('system_settings')
        .update({ tariff_per_kwh: newTariff })
        .eq('id', 1);

      if (settingsError) throw settingsError;

      // 2. Insert into audit logs
      const { error: logError } = await supabase.from('activity_logs').insert({
        action_type: 'TARIFF_CHANGE',
        description: `Base tariff cost updated to ${newTariff}/kWh`,
        performed_by: adminEmail,
      });

      if (logError) throw logError;
      return newTariff;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['systemSettings'] });
      queryClient.invalidateQueries({ queryKey: ['activityLogs'] });
      toast.success('Tariff metrics updated globally.');
    },
    onError: (err: any) => {
      toast.error(`Failed to update tariff: ${err.message}`);
    },
  });
}
