export interface Flat {
  id: string;
  flat_name: string;
  allocated_credit_kwh: number;
  created_at: string;
}

export interface TelemetryLog {
  id: number;
  flat_id: string;
  voltage: number;
  current: number;
  power: number;
  power_factor: number;
  frequency: number;
  energy_consumed_kwh: number;
  created_at: string;
}
