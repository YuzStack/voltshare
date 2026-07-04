import type { TelemetryLog } from '../types/hardwareTelemetry';

// Keep track of energy accumulation locally in memory so it grows over time
const energyBaselines: Record<string, number> = {
  '1': 0.1452,
  '2': 0.3891,
};

export function generateMockTelemetry(flatId: string): TelemetryLog {
  const isFlat1 = flatId === '1';

  // Give Flat 1 and Flat 2 slightly different load profiles
  const baseVoltage = 220.0;
  const voltage = baseVoltage + (Math.random() * 4 - 2); // 218V - 222V

  // Flat 1 mimics a higher load (e.g., AC/fridge), Flat 2 mimics a lighter load (e.g., lights/laptop)
  const current = isFlat1
    ? 2.0 + Math.random() * 1.5 // 2.0A - 3.5A
    : 0.4 + Math.random() * 0.6; // 0.4A - 1.0A

  const power = voltage * current;
  const frequency = 50.0 + (Math.random() * 0.2 - 0.1);
  const power_factor = isFlat1
    ? 0.92 + Math.random() * 0.05
    : 0.82 + Math.random() * 0.05;

  // Simulate slow accumulation of energy consumed every second
  energyBaselines[flatId] += power / 3600 / 1000;

  return {
    voltage: parseFloat(voltage.toFixed(1)),
    current: parseFloat(current.toFixed(3)),
    power: parseFloat(power.toFixed(1)),
    frequency: parseFloat(frequency.toFixed(1)),
    power_factor: parseFloat(Math.min(1, power_factor).toFixed(2)),
    energy_kwh: parseFloat(energyBaselines[flatId].toFixed(5)),
    timestamp_ms: Date.now(),
    valid: true,
  };
}
