import { useState, useEffect } from 'react';

const TARIFF_KEY = 'voltshare_tariff_rate';
const DEFAULT_TARIFF = 50; // Default placeholder: ₦50 per kWh

export function useTariff() {
  const [tariffRate, setTariffRate] = useState<number>(() => {
    const saved = localStorage.getItem(TARIFF_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed >= 0) return parsed;
    }
    return DEFAULT_TARIFF;
  });

  const updateTariffRate = (newRate: number) => {
    localStorage.setItem(TARIFF_KEY, newRate.toString());
    setTariffRate(newRate);
    // Broadcast event across windows/tabs/components for real-time update
    window.dispatchEvent(new Event('voltshare_tariff_updated'));
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const updated = localStorage.getItem(TARIFF_KEY);
      if (updated) {
        const parsed = Number(updated);
        if (Number.isFinite(parsed)) setTariffRate(parsed);
      }
    };

    window.addEventListener('voltshare_tariff_updated', handleStorageChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener(
        'voltshare_tariff_updated',
        handleStorageChange,
      );
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return { tariffRate, updateTariffRate, DEFAULT_TARIFF };
}
