// Mapped exactly to the transmitted JSON structure
export interface TelemetryLog {
  voltage: number;
  current: number;
  energy_kwh: number;
  frequency: number;
  power: number;
  power_factor: number;
  timestamp_ms: number;
  valid: boolean;
}

// Flat metadata representation for the UI layout navigation
export interface FlatNode {
  id: string;
  flat_name: string;
}
