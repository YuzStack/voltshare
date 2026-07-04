import { useQuery } from '@tanstack/react-query';

import {
  HARDWARE_ENDPOINTS,
  USE_MOCK_HARDWARE,
} from '../../../config/hardware';
import { generateMockTelemetry } from '../../../config/mockTelemetry';
import type { TelemetryLog } from '../../../types/hardwareTelemetry';

export function useHardwareTelemetry(flatId: string) {
  return useQuery<TelemetryLog>({
    queryKey: ['hardwareTelemetry', flatId],
    queryFn: async () => {
      if (USE_MOCK_HARDWARE) {
        // Generates specific distinct values for this specific flat node
        return generateMockTelemetry(flatId);
      }

      // Appends the parameter dynamically to the hardware endpoint request string
      const res = await fetch(`${HARDWARE_ENDPOINTS.telemetry}/${flatId}`);
      if (!res.ok) throw new Error('Hardware connection timeout');
      return res.json();
    },
    refetchInterval: 2_000,
    retry: 1,
    refetchIntervalInBackground: true,
    enabled: Boolean(flatId),
  });
}
