import { useNavigate } from 'react-router';
import { IoHomeOutline, IoChevronForward } from 'react-icons/io5';

import { useHardwareTelemetry } from '../hooks/useHardwareTelemetry';
import { useTariff } from '../../../hooks/useTariff';
import { calculateCost, formatNaira } from '../../../utils/billing';

interface FlatOverviewCardProps {
  node: { id: string; flat_name: string };
}

export default function FlatOverviewCard({ node }: FlatOverviewCardProps) {
  const navigate = useNavigate();
  const { data: metrics, error } = useHardwareTelemetry(node.id);
  const { tariffRate } = useTariff();

  const isOffline = Boolean(error || !metrics);
  const voltage = metrics?.voltage ?? 0;
  const current = metrics?.current ?? 0;
  const power = metrics?.power ?? 0;
  const energyConsumed = metrics?.energy_kwh ?? 0;

  // Calculate live electricity cost in Naira
  const totalCost = calculateCost(energyConsumed, tariffRate);

  return (
    <div
      onClick={() => navigate(isOffline ? '/' : `/flat/${node.id}`)}
      className='group border-border-subtle bg-surface hover:border-brand-primary flex cursor-pointer flex-col justify-between gap-6 rounded-2xl border p-6 shadow-xs transition-all duration-300 hover:shadow-md'
    >
      <div className='w-full space-y-4'>
        {/* Card Top Title Block */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2.5'>
            <div className='text-brand-primary rounded-md bg-sky-50 p-1.5 transition-colors group-hover:bg-sky-100'>
              <IoHomeOutline className='text-lg' />
            </div>
            <h3 className='text-text-main text-lg font-bold'>
              {node.flat_name}
            </h3>
          </div>

          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
              isOffline
                ? 'border border-red-100 bg-red-50 text-red-600'
                : 'text-brand-success border border-emerald-100 bg-emerald-50'
            }`}
          >
            {isOffline ? 'Meter Offline' : 'Connected'}
          </span>
        </div>

        {/* Landlord-friendly energy & billing stats */}
        <div className='border-border-subtle grid grid-cols-3 gap-3 border-t border-b py-4 font-sans'>
          <div className='space-y-1'>
            <span className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
              Live Load
            </span>
            <p className='text-text-main font-mono text-lg font-black'>
              {power.toFixed(1)} W
            </p>
          </div>

          <div className='space-y-1'>
            <span className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
              Energy Used
            </span>
            <p className='text-text-main font-mono text-lg font-black'>
              {energyConsumed.toFixed(3)}{' '}
              <span className='text-text-muted text-xs font-normal'>kWh</span>
            </p>
          </div>

          <div className='space-y-1'>
            <span className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
              Total Cost
            </span>
            <p className='text-brand-success font-mono text-lg font-black'>
              {formatNaira(totalCost)}
            </p>
          </div>
        </div>

        {/* Quick diagnostic line summary */}
        <div className='text-text-muted flex items-center justify-between font-mono text-xs'>
          <div className='flex gap-3'>
            <span>
              Voltage:{' '}
              <span className='text-text-main font-medium'>
                {voltage.toFixed(1)}V
              </span>
            </span>
            <span>
              Flow:{' '}
              <span className='text-text-main font-medium'>
                {current.toFixed(3)}A
              </span>
            </span>
          </div>

          <div className='text-brand-primary flex items-center gap-1 font-sans font-medium transition-transform group-hover:translate-x-1'>
            View full report <IoChevronForward />
          </div>
        </div>
      </div>
    </div>
  );
}
