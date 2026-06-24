import { useParams, Link } from 'react-router';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import {
  IoArrowBack,
  IoRadioOutline,
  IoFlashOutline,
  IoWaterOutline,
  IoSpeedometerOutline,
  IoPulseOutline,
  IoPieChartOutline,
  IoTrendingUpOutline,
  IoPowerOutline,
} from 'react-icons/io5';
import { useToggleRelay } from '../hooks/useToggleRelay';

import { useFlats } from '../hooks/useFlats';
import { useTelemetry } from '../hooks/useTelemetry';

export default function FlatDashboard() {
  const { id } = useParams<{ id: string }>();
  const { data: flats } = useFlats();
  const { latestLog, isLoading } = useTelemetry(id || '');

  const toggleRelayMutation = useToggleRelay();

  const currentFlat = flats?.find(f => f.id === id);

  if (isLoading || !currentFlat) {
    return (
      <div className='flex min-h-[50vh] items-center justify-center'>
        <p className='text-text-muted animate-pulse font-medium'>
          Connecting live telemetry socket...
        </p>
      </div>
    );
  }

  const energyConsumed = latestLog?.energy_consumed_kwh || 0;
  const totalAllocated = currentFlat.allocated_credit_kwh;
  const remainingCredit = Math.max(0, totalAllocated - energyConsumed);

  const chartData = [
    {
      name: 'Consumed Energy',
      value: parseFloat(energyConsumed.toFixed(2)),
      color: '#0ea5e9',
    }, // sky-500
    {
      name: 'Remaining Credit',
      value: parseFloat(remainingCredit.toFixed(2)),
      color: '#10b981',
    }, // emerald-500
  ];

  const metrics = [
    {
      label: 'Voltage',
      value: `${latestLog?.voltage ?? 0} V`,
      icon: <IoSpeedometerOutline className='text-lg text-amber-500' />,
    },
    {
      label: 'Current',
      value: `${latestLog?.current ?? 0} A`,
      icon: <IoWaterOutline className='text-lg text-blue-500' />,
    },
    {
      label: 'Active Power',
      value: `${latestLog?.power ?? 0} W`,
      icon: <IoFlashOutline className='text-lg text-red-500' />,
    },
    {
      label: 'Power Factor',
      value: `${latestLog?.power_factor ?? 0}`,
      icon: <IoPieChartOutline className='text-lg text-purple-500' />,
    },
    {
      label: 'Frequency',
      value: `${latestLog?.frequency ?? 0} Hz`,
      icon: <IoPulseOutline className='text-lg text-pink-500' />,
    },
    {
      label: 'Total Accumulated',
      value: `${energyConsumed.toFixed(2)} kWh`,
      icon: <IoTrendingUpOutline className='text-lg text-emerald-500' />,
    },
  ];

  return (
    <div className='space-y-8'>
      {/* Navigation Top Bar */}
      <div className='flex items-center justify-between'>
        <Link
          to='/'
          className='text-text-muted hover:text-brand-primary flex items-center gap-2 text-sm font-medium transition-colors'
        >
          <IoArrowBack /> Back to System Overview
        </Link>
        <div className='text-brand-success flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold'>
          <IoRadioOutline className='animate-spin text-sm' /> Live Streaming
          Active
        </div>
      </div>

      <div>
        <h2 className='text-text-main text-3xl font-extrabold tracking-tight'>
          {currentFlat.flat_name} Nodes
        </h2>
        <p className='text-text-muted text-sm'>
          Real-time parameters streamed directly from PZEM-004T core sensor
        </p>
      </div>

      {/* Administrative Grid Control Relay Switch */}
      <div
        className={`mb-8 flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-colors sm:flex-row sm:items-center ${
          currentFlat.relay_status
            ? 'border-emerald-200 bg-emerald-50/40'
            : 'border-red-200 bg-red-50/40'
        }`}
      >
        <div>
          <h3 className='text-md text-text-main flex items-center gap-2 font-bold'>
            <IoPowerOutline
              className={
                currentFlat.relay_status ? 'text-brand-success' : 'text-red-500'
              }
            />
            Remote Breakpoint Controller
          </h3>
          <p className='text-text-muted mt-0.5 text-xs'>
            {currentFlat.relay_status
              ? 'The physical contactor relay is currently energized, delivering load capacity.'
              : 'The physical relay contactor has been opened. Grid power output killed.'}
          </p>
        </div>

        <button
          disabled={toggleRelayMutation.isPending}
          onClick={() =>
            toggleRelayMutation.mutate({
              flatId: currentFlat.id,
              currentStatus: currentFlat.relay_status,
            })
          }
          className={`cursor-pointer rounded-xl border px-5 py-2.5 text-sm font-bold tracking-wide shadow-xs transition-all active:scale-98 disabled:opacity-50 ${
            currentFlat.relay_status
              ? 'border-red-600 bg-red-500 text-white hover:bg-red-600'
              : 'bg-brand-success border-emerald-600 text-white hover:bg-emerald-600'
          }`}
        >
          {toggleRelayMutation.isPending
            ? 'Processing command...'
            : currentFlat.relay_status
              ? 'Disconnect Grid Power'
              : 'Restore Grid Power'}
        </button>
      </div>

      {/* Grid Platform Splitting */}
      <div className='grid gap-8 lg:grid-cols-3'>
        {/* Metric Chart Card Container */}
        <div className='border-border-subtle bg-surface flex min-h-90 flex-col items-center justify-center rounded-2xl border p-6 shadow-sm'>
          <h3 className='text-md text-text-main mb-2 self-start font-bold'>
            Credit Matrix Ratio
          </h3>

          <div className='relative flex h-56 w-full items-center justify-center'>
            <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                  data={chartData}
                  cx='50%'
                  cy='50%'
                  innerRadius={68}
                  outerRadius={88}
                  paddingAngle={4}
                  dataKey='value'
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    color: '#0f172a',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Inner Ring Data Text */}
            <div className='absolute text-center'>
              <p className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
                Remaining
              </p>
              <p className='text-brand-success my-0.5 font-mono text-3xl font-extrabold'>
                {remainingCredit.toFixed(1)}
              </p>
              <p className='text-text-muted text-[11px] font-medium'>
                of {totalAllocated} kWh
              </p>
            </div>
          </div>

          {/* Color Key Map Legends */}
          <div className='border-border-subtle mt-2 flex w-full flex-col gap-2 border-t pt-4 text-xs'>
            <div className='flex items-center justify-between'>
              <div className='text-text-muted flex items-center gap-2'>
                <span className='bg-brand-success block h-2.5 w-2.5 rounded-full' />
                Remaining Credit Balance
              </div>
              <span className='text-text-main font-mono font-bold'>
                {remainingCredit.toFixed(2)} kWh
              </span>
            </div>
            <div className='flex items-center justify-between'>
              <div className='text-text-muted flex items-center gap-2'>
                <span className='bg-brand-primary block h-2.5 w-2.5 rounded-full' />
                Consumed Energy Accumulation
              </div>
              <span className='text-text-main font-mono font-bold'>
                {energyConsumed.toFixed(2)} kWh
              </span>
            </div>
          </div>
        </div>

        {/* Telemetry Index Parameter Matrices */}
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-2'>
          {metrics.map((metric, i) => (
            <div
              key={i}
              className='border-border-subtle bg-surface flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-shadow hover:shadow-sm'
            >
              <div className='text-text-muted flex items-center gap-2 text-xs font-bold tracking-wider uppercase'>
                {metric.icon}
                {metric.label}
              </div>
              <div className='text-text-main mt-6 font-mono text-2xl font-black tracking-tight'>
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
