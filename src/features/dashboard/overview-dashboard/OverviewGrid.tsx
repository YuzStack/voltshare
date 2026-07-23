import { IoRadioOutline } from 'react-icons/io5';
import { FLAT_NODES, USE_MOCK_HARDWARE } from '../../../config/hardware';
import FlatOverviewCard from '../overview-dashboard/FlatOverviewCard';

export default function OverviewGrid() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h2 className='text-text-main text-2xl font-black tracking-tight'>
            Connected Buildings & Flats
          </h2>
          <p className='text-text-muted text-sm'>
            Real-time energy use tracker. Select any flat to view detailed
            electricity graphs and stats.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-semibold ${
            USE_MOCK_HARDWARE
              ? 'border-amber-200 bg-amber-50 text-amber-600'
              : 'text-brand-success border-emerald-200 bg-emerald-50'
          }`}
        >
          <IoRadioOutline
            className={`text-sm ${!USE_MOCK_HARDWARE && 'animate-spin'}`}
          />
          {USE_MOCK_HARDWARE
            ? 'Demo Mode (Every 1s)'
            : 'Live Meter Readings (Every 1s)'}
        </div>
      </div>

      <main className='grid gap-6 md:grid-cols-2'>
        {FLAT_NODES.map(node => (
          <FlatOverviewCard key={node.id} node={node} />
        ))}
      </main>
    </div>
  );
}
