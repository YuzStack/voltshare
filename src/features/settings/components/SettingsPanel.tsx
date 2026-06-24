import { useState } from 'react';
import {
  IoSettingsOutline,
  IoCashOutline,
  IoListOutline,
  IoBuildOutline,
} from 'react-icons/io5';

import { useFlats } from '../../dashboard/hooks/useFlats';
import { useSystemSettings } from '../hooks/useSystemSettings';
import { useActivityLogs } from '../hooks/useActivityLogs';
import { useUpdateTariff } from '../hooks/useUpdateTariff';
import { useRechargeFlat } from '../hooks/useRechargeFlat';

export default function SettingsPanel() {
  const mockAdminEmail = 'landlord@voltshare.com'; // Temporary until Auth is wired up

  // Query Hooks
  const { data: flats } = useFlats();
  const { data: settings, isLoading: settingsLoading } = useSystemSettings();
  const { data: logs, isLoading: logsLoading } = useActivityLogs();

  // Mutation Hooks
  const updateTariffMutation = useUpdateTariff();
  const rechargeMutation = useRechargeFlat();

  // Local Form States
  const [newTariff, setNewTariff] = useState('');
  const [selectedFlatId, setSelectedFlatId] = useState('');
  const [rechargeAmount, setRechargeAmount] = useState('');

  const handleTariffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTariff || isNaN(parseFloat(newTariff))) return;
    updateTariffMutation.mutate({
      newTariff: parseFloat(newTariff),
      adminEmail: mockAdminEmail,
    });
    setNewTariff('');
  };

  const handleRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetFlat = flats?.find(f => f.id === selectedFlatId);
    if (!targetFlat || !rechargeAmount || isNaN(parseFloat(rechargeAmount)))
      return;

    // Call our useRechargeFlat mutation hook
    rechargeMutation.mutate({
      flatId: targetFlat.id,
      flatName: targetFlat.flat_name,
      amountKwh: parseFloat(rechargeAmount),
      currentAllocation: targetFlat.allocated_credit_kwh,
      adminEmail: mockAdminEmail,
    });
    setRechargeAmount('');
  };

  if (settingsLoading)
    return (
      <div className='text-text-muted p-12 text-center'>
        Loading settings context...
      </div>
    );

  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-text-main flex items-center gap-2.5 text-3xl font-extrabold tracking-tight'>
          <IoSettingsOutline /> Control Center
        </h2>
        <p className='text-text-muted text-sm'>
          Manage global micro-grid pricing, credits, and review system
          operations.
        </p>
      </div>

      <div className='grid gap-8 md:grid-cols-2'>
        {/* Left Column: Adjustments Forms */}
        <div className='space-y-6'>
          {/* Tariff Form Card */}
          <div className='border-border-subtle bg-surface rounded-2xl border p-6 shadow-xs'>
            <h3 className='text-md text-text-main mb-1 flex items-center gap-2 font-bold'>
              <IoBuildOutline className='text-brand-primary' /> Utility Tariff
              Configuration
            </h3>
            <p className='text-text-muted mb-4 text-xs'>
              Set the current energetic billing base cost per kilowatt-hour.
            </p>

            <div className='bg-bg-app mb-4 flex items-center justify-between rounded-xl p-3 text-sm'>
              <span className='text-text-muted'>Current Base Tariff:</span>
              <span className='text-text-main font-mono text-base font-bold'>
                {settings?.currency_symbol}
                {settings?.tariff_per_kwh?.toFixed(2)} / kWh
              </span>
            </div>

            <form onSubmit={handleTariffSubmit} className='flex gap-3'>
              <input
                type='number'
                step='0.01'
                placeholder='e.g., 5.50'
                value={newTariff}
                onChange={e => setNewTariff(e.target.value)}
                className='bg-bg-app border-border-subtle text-text-main focus:outline-brand-primary flex-1 rounded-xl border px-4 py-2 font-mono text-sm'
              />
              <button
                type='submit'
                disabled={updateTariffMutation.isPending}
                className='bg-brand-primary cursor-pointer rounded-xl border border-sky-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-sky-600'
              >
                Update
              </button>
            </form>
          </div>

          {/* Recharge Token Form Card */}
          <div className='border-border-subtle bg-surface rounded-2xl border p-6 shadow-xs'>
            <h3 className='text-md text-text-main mb-1 flex items-center gap-2 font-bold'>
              <IoCashOutline className='text-brand-success' /> Prepaid Credit
              Injector
            </h3>
            <p className='text-text-muted mb-4 text-xs'>
              Top up a tenant's allocated energy balance node manually.
            </p>

            <form onSubmit={handleRechargeSubmit} className='space-y-4'>
              <div>
                <label className='text-text-muted mb-1.5 block text-xs font-bold tracking-wider uppercase'>
                  Select Target Node
                </label>
                <select
                  value={selectedFlatId}
                  onChange={e => setSelectedFlatId(e.target.value)}
                  className='bg-bg-app border-border-subtle text-text-main focus:outline-brand-primary w-full rounded-xl border px-4 py-2.5 text-sm'
                >
                  <option value=''>-- Choose a Flat --</option>
                  {flats?.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.flat_name} (Current:{' '}
                      {f.allocated_credit_kwh.toFixed(1)} kWh)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className='text-text-muted mb-1.5 block text-xs font-bold tracking-wider uppercase'>
                  Credit Token Value (kWh)
                </label>
                <div className='flex gap-3'>
                  <input
                    type='number'
                    placeholder='Amount in kWh'
                    value={rechargeAmount}
                    onChange={e => setRechargeAmount(e.target.value)}
                    className='bg-bg-app border-border-subtle text-text-main focus:outline-brand-primary flex-1 rounded-xl border px-4 py-2 font-mono text-sm'
                  />
                  <button
                    type='submit'
                    disabled={rechargeMutation.isPending}
                    className='bg-brand-success cursor-pointer rounded-xl border border-emerald-600 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-emerald-600'
                  >
                    Top Up
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Audit Logs Trail */}
        <div className='border-border-subtle bg-surface flex h-115 flex-col rounded-2xl border p-6 shadow-xs'>
          <h3 className='text-md text-text-main mb-1 flex items-center gap-2 font-bold'>
            <IoListOutline className='text-purple-500' /> Operational System
            Activity Logs
          </h3>
          <p className='text-text-muted mb-4 text-xs'>
            Immutable structural track records of recent administrator
            interventions.
          </p>

          <div className='flex-1 space-y-3 overflow-y-auto pr-1'>
            {logsLoading ? (
              <p className='text-text-muted pt-12 text-center text-xs'>
                Streaming logs data trail...
              </p>
            ) : logs && logs.length > 0 ? (
              logs.map(log => (
                <div
                  key={log.id}
                  className='bg-bg-app border-border-subtle flex flex-col gap-1 rounded-xl border p-3 text-xs'
                >
                  <div className='flex items-center justify-between font-medium'>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide ${
                        log.action_type === 'RECHARGE'
                          ? 'text-brand-success border border-emerald-200 bg-emerald-50'
                          : 'text-brand-primary border border-sky-200 bg-sky-50'
                      }`}
                    >
                      {log.action_type}
                    </span>
                    <span className='text-text-muted font-mono'>
                      {new Date(log.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className='text-text-main mt-1 font-sans'>
                    {log.description}
                  </p>
                  <span className='text-text-muted self-end text-[10px] italic'>
                    By: {log.performed_by}
                  </span>
                </div>
              ))
            ) : (
              <p className='text-text-muted pt-12 text-center text-xs'>
                No activity events recorded yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
