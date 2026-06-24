import { useNavigate } from 'react-router';
import { IoHomeOutline, IoChevronForward } from 'react-icons/io5';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

import { useFlats } from '../hooks/useFlats';
import { useTelemetry } from '../hooks/useTelemetry';

export default function OverviewGrid() {
  const { data: flats } = useFlats();

  return (
    <div className='space-y-6'>
      <div>
        <h2 className='text-text-main text-2xl font-bold tracking-tight'>
          Connected System Nodes
        </h2>
        <p className='text-text-muted text-sm'>
          Click any flat to review complete electric index parameters
        </p>
      </div>

      <main className='grid gap-6 md:grid-cols-2'>
        {flats?.map(flat => (
          <FlatCard key={flat.id} flat={flat} />
        ))}
      </main>
    </div>
  );
}

interface FlatCardProps {
  flat: { id: string; flat_name: string; allocated_credit_kwh: number };
}

function FlatCard({ flat }: FlatCardProps) {
  const navigate = useNavigate();
  const { latestLog } = useTelemetry(flat.id);

  const energyConsumed = latestLog?.energy_consumed_kwh || 0;
  const totalAllocated = flat.allocated_credit_kwh;
  const remainingCredit = Math.max(0, totalAllocated - energyConsumed);

  const chartData = [
    { value: parseFloat(energyConsumed.toFixed(2)), color: '#0ea5e9' }, // Brand Primary (Blue)
    { value: parseFloat(remainingCredit.toFixed(2)), color: '#10b981' }, // Brand Success (Green)
  ];

  return (
    <div
      onClick={() => navigate(`/flat/${flat.id}`)}
      className='group border-border-subtle bg-surface hover:border-brand-primary flex cursor-pointer flex-col items-center justify-between gap-6 rounded-2xl border p-6 shadow-xs transition-all duration-300 hover:shadow-md sm:flex-row'
    >
      <div className='w-full flex-1 space-y-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2.5'>
            <div className='text-brand-primary rounded-md bg-sky-50 p-1.5 transition-colors group-hover:bg-sky-100'>
              <IoHomeOutline className='text-lg' />
            </div>
            <h3 className='text-text-main text-lg font-bold'>
              {flat.flat_name}
            </h3>
          </div>
          <span className='text-brand-success rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold'>
            Online
          </span>
        </div>

        <div className='space-y-1.5 font-sans'>
          <div className='text-text-muted flex justify-between text-xs'>
            <span>Used Balance:</span>
            <span className='text-text-main font-mono font-medium'>
              {energyConsumed.toFixed(2)} kWh
            </span>
          </div>
          <div className='text-text-muted flex justify-between text-xs'>
            <span>Credit Remaining:</span>
            <span className='text-brand-success font-mono font-semibold'>
              {remainingCredit.toFixed(2)} kWh
            </span>
          </div>
        </div>

        <div className='text-brand-primary flex items-center gap-1 pt-2 text-xs font-medium transition-transform group-hover:translate-x-1'>
          View full telemetry <IoChevronForward />
        </div>
      </div>

      {/* Embedded Donut Chart Miniature */}
      <div className='relative flex h-28 w-28 shrink-0 items-center justify-center'>
        <ResponsiveContainer width='100%' height='100%'>
          <PieChart>
            <Pie
              data={chartData}
              cx='50%'
              cy='50%'
              innerRadius={28}
              outerRadius={38}
              paddingAngle={3}
              dataKey='value'
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className='absolute text-center'>
          <span className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
            Left
          </span>
          <p className='text-text-main font-mono text-xs font-bold'>
            {((remainingCredit / totalAllocated) * 100).toFixed(0)}%
          </p>
        </div>
      </div>
    </div>
  );
}
