/**
 * Calculates total billing cost in Naira
 * @param energyKwh Total kWh consumed
 * @param ratePerKwh Rate in Naira per kWh
 */
export function calculateCost(energyKwh: number, ratePerKwh: number): number {
  return energyKwh * ratePerKwh;
}

/**
 * Formats a numeric value into Nigerian Naira currency format
 */
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
