import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import { toast } from 'react-hot-toast';

interface RechargeParams {
  flatId: string;
  flatName: string;
  amountKwh: number;
  currentAllocation: number;
  adminEmail: string;
}

export function useRechargeFlat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: RechargeParams) => {
      const newTotal = params.currentAllocation + params.amountKwh;

      // 1. Top up the allocation balance
      const { error: flatError } = await supabase
        .from('flats')
        .update({ allocated_credit_kwh: newTotal })
        .eq('id', params.flatId);

      if (flatError) throw flatError;

      // 2. Insert into audit logs
      const { error: logError } = await supabase.from('activity_logs').insert({
        action_type: 'RECHARGE',
        description: `Injected +${params.amountKwh} kWh into ${params.flatName} (New Total: ${newTotal} kWh)`,
        performed_by: params.adminEmail,
      });

      if (logError) throw logError;
      return params;
    },
    onSuccess: data => {
      queryClient.invalidateQueries({ queryKey: ['flats'] });
      queryClient.invalidateQueries({ queryKey: ['activityLogs'] });
      toast.success(`Successfully added credit to ${data.flatName}!`);
    },
    onError: (err: any) => {
      toast.error(`Recharge operation failed: ${err.message}`);
    },
  });
}
