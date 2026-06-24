export interface Flat {
  id: string;
  flat_name: string;
  allocated_credit_kwh: number;
  relay_status: boolean;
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

export interface SystemSettings {
  id: number;
  tariff_per_kwh: number;
  currency_symbol: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  action_type:
    | 'RECHARGE'
    | 'TARIFF_CHANGE'
    | 'FORCE_DISCONNECT'
    | 'FORCE_CONNECT';
  description: string;
  performed_by: string;
  created_at: string;
}
