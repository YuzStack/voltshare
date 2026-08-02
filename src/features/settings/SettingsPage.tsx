import { useState } from 'react';
import { toast } from 'react-hot-toast';
import {
  IoSettingsOutline,
  IoPricetagOutline,
  IoSaveOutline,
  IoRefreshOutline,
  IoInformationCircleOutline,
} from 'react-icons/io5';

import { useTariff } from '../../hooks/useTariff';

export default function SettingsPage() {
  const { tariffRate, updateTariffRate, DEFAULT_TARIFF } = useTariff();
  const [inputRate, setInputRate] = useState<string>(tariffRate.toString());

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = Number(inputRate);

    if (!Number.isFinite(value) || value < 0) {
      toast.error('Please enter a valid positive rate amount');
      return;
    }

    updateTariffRate(value);
    toast.success(`Tariff rate updated to ₦${value.toFixed(2)} / kWh`);
  };

  const handleApplyPreset = (preset: number) => {
    setInputRate(preset.toString());
    updateTariffRate(preset);
    toast.success(`Preset applied: ₦${preset} / kWh`);
  };

  const handleResetDefault = () => {
    setInputRate(DEFAULT_TARIFF.toString());
    updateTariffRate(DEFAULT_TARIFF);
    toast.success(`Reset to default ₦${DEFAULT_TARIFF} / kWh`);
  };

  return (
    <div className='mx-auto max-w-4xl space-y-8'>
      {/* Page Header */}
      <div>
        <div className='text-brand-primary mb-1 flex items-center gap-2.5'>
          <IoSettingsOutline className='text-2xl' />
          <h2 className='text-text-main text-2xl font-black tracking-tight'>
            System Settings & Billing
          </h2>
        </div>
        <p className='text-text-muted text-sm'>
          Configure landlord tariff rates, billing rules, and sub-meter node
          preferences.
        </p>
      </div>

      <div className='grid gap-8 md:grid-cols-3'>
        {/* Main Tariff Configuration Form */}
        <div className='space-y-6 md:col-span-2'>
          <form
            onSubmit={handleSave}
            className='border-border-subtle bg-surface space-y-6 rounded-2xl border p-6 shadow-xs'
          >
            <div className='text-text-main border-border-subtle flex items-center gap-2 border-b pb-4 font-bold'>
              <IoPricetagOutline className='text-brand-primary text-xl' />
              Electricity Tariff Rate (₦ / kWh)
            </div>

            <div className='space-y-2'>
              <label
                htmlFor='tariff'
                className='text-text-main block text-xs font-bold tracking-wider uppercase'
              >
                Cost per Kilowatt-Hour (kWh)
              </label>
              <div className='relative flex items-center'>
                <span className='text-text-muted absolute left-4 font-mono font-bold'>
                  ₦
                </span>
                <input
                  id='tariff'
                  type='number'
                  step='0.01'
                  min='0'
                  value={inputRate}
                  onChange={e => setInputRate(e.target.value)}
                  placeholder='100.00'
                  className='border-border-subtle bg-bg-app text-text-main focus:border-brand-primary w-full rounded-xl border py-3 pr-4 pl-9 font-mono text-lg font-bold transition-colors focus:outline-hidden'
                />
              </div>
              <p className='text-text-muted text-xs'>
                This rate applies directly to total kWh consumed across all
                connected flats.
              </p>
            </div>

            {/* Quick Presets */}
            <div className='space-y-2'>
              <span className='text-text-muted block text-[11px] font-bold tracking-wider uppercase'>
                Quick Tariff Presets
              </span>
              <div className='flex flex-wrap gap-2'>
                {[50, 100, 150, 200, 250].map(preset => (
                  <button
                    key={preset}
                    type='button'
                    onClick={() => handleApplyPreset(preset)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                      Number(inputRate) === preset
                        ? 'border-brand-primary text-brand-primary bg-sky-50'
                        : 'border-border-subtle bg-surface text-text-main hover:bg-bg-app'
                    }`}
                  >
                    ₦{preset} / kWh
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className='border-border-subtle flex items-center justify-between border-t pt-4'>
              <button
                type='button'
                onClick={handleResetDefault}
                className='text-text-muted hover:text-text-main flex items-center gap-1.5 text-xs font-medium transition-colors'
              >
                <IoRefreshOutline /> Reset to Default (₦{DEFAULT_TARIFF})
              </button>

              <button
                type='submit'
                className='bg-brand-primary flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-sky-600'
              >
                <IoSaveOutline className='text-sm' /> Save Tariff Changes
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar System Overview */}
        <div className='space-y-4'>
          <div className='border-border-subtle bg-surface space-y-3 rounded-2xl border p-5 shadow-xs'>
            <div className='text-text-main flex items-center gap-2 text-xs font-bold tracking-wider uppercase'>
              <IoInformationCircleOutline className='text-brand-primary text-base' />
              Billing Mechanics
            </div>
            <p className='text-text-muted text-xs leading-relaxed'>
              VoltShare automatically computes real-time costs using:
            </p>
            <div className='border-border-subtle bg-bg-app text-text-main space-y-1 rounded-xl border p-3 font-mono text-xs'>
              <div className='text-brand-success font-bold'>
                Cost = kWh × Rate
              </div>
              <div className='text-text-muted text-[11px]'>
                Stored locally in browser
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
