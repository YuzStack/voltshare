import { useParams, Link } from 'react-router';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import {
  IoArrowBack,
  IoRadioOutline,
  IoFlashOutline,
  IoWaterOutline,
  IoSpeedometerOutline,
  IoPieChartOutline,
  IoTrendingUpOutline,
  IoAlertCircleOutline,
  IoCashOutline,
} from 'react-icons/io5';
import { useHardwareTelemetry } from '../hooks/useHardwareTelemetry';
import { FLAT_NODES, USE_MOCK_HARDWARE } from '../../../config/hardware';
import { useTariff } from '../../../hooks/useTariff';
import { calculateCost, formatNaira } from '../../../utils/billing';

export default function FlatDashboard() {
  const { id } = useParams<{ id: string }>();
  const { tariffRate } = useTariff();

  const currentFlat = FLAT_NODES.find(f => f.id === id);
  const { data: metrics, isLoading, error } = useHardwareTelemetry(id || '');

  if (!currentFlat) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center text-center'>
        <IoAlertCircleOutline className='mb-2 text-4xl text-red-500' />
        <h3 className='text-text-main font-bold'>Flat Not Found</h3>
        <Link
          to='/'
          className='text-brand-primary mt-2 text-sm font-medium hover:underline'
        >
          Back to Dashboard Overview
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center space-y-2'>
        <div className='border-brand-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent'></div>
        <p className='text-text-muted text-sm font-medium'>
          Reading meter stats...
        </p>
      </div>
    );
  }

  if (error || !metrics) {
    return (
      <div className='space-y-4'>
        <Link
          to='/'
          className='text-text-muted hover:text-brand-primary flex items-center gap-2 text-sm font-medium transition-colors'
        >
          <IoArrowBack /> Back to Overview
        </Link>
        <div className='flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/50 p-8 text-center'>
          <IoAlertCircleOutline className='mb-2 text-3xl text-red-500' />
          <h3 className='text-text-main font-bold'>
            {currentFlat.flat_name} Connection Offline
          </h3>
          <p className='text-text-muted mt-1 max-w-sm text-xs'>
            Unable to reach the meter. Please ensure you are connected to the
            sub-meter Wi-Fi network.
          </p>
        </div>
      </div>
    );
  }

  // Calculate live billing cost
  const totalCost = calculateCost(metrics.energy_kwh, tariffRate);

  // Handle Power Factor metrics simply
  const pfValue = Math.min(1, Math.max(0, metrics.power_factor));
  const pfPercentage = (pfValue * 100).toFixed(0);
  const chartData = [
    { name: 'Used Power Efficiency', value: pfValue, color: '#10b981' },
    {
      name: 'Unused Energy Loss',
      value: parseFloat((1 - pfValue).toFixed(2)),
      color: '#e2e8f0',
    },
  ];

  // Friendly landlord labels including Real-Time Bill
  const operationalIndexes = [
    {
      label: 'Accrued Bill (at ₦' + tariffRate + '/kWh)',
      value: formatNaira(totalCost),
      icon: <IoCashOutline className='text-lg text-emerald-600' />,
      highlight: true,
    },
    {
      label: 'Total Energy Used',
      value: `${metrics.energy_kwh.toFixed(4)} kWh`,
      icon: <IoTrendingUpOutline className='text-lg text-emerald-500' />,
    },
    {
      label: 'Live Power Load',
      value: `${metrics.power.toFixed(1)} W`,
      icon: <IoFlashOutline className='text-lg text-red-500' />,
    },
    {
      label: 'Voltage (Line Health)',
      value: `${metrics.voltage.toFixed(1)} V`,
      icon: <IoSpeedometerOutline className='text-lg text-amber-500' />,
    },
    {
      label: 'Current (Electricity Flow)',
      value: `${metrics.current.toFixed(3)} A`,
      icon: <IoWaterOutline className='text-lg text-blue-500' />,
    },
    {
      label: 'Power Efficiency Rating',
      value: `${metrics.power_factor.toFixed(2)}`,
      icon: <IoPieChartOutline className='text-lg text-purple-500' />,
    },
  ];

  return (
    <div className='space-y-8'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <Link
          to='/'
          className='text-text-muted hover:text-brand-primary flex items-center gap-2 text-sm font-medium transition-colors'
        >
          <IoArrowBack /> Back to Dashboard Overview
        </Link>

        <div
          className={`inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-xs font-semibold ${
            USE_MOCK_HARDWARE
              ? 'border border-amber-200 bg-amber-50 text-amber-600'
              : 'text-brand-success border border-emerald-200 bg-emerald-50'
          }`}
        >
          <IoRadioOutline
            className={`text-sm ${!USE_MOCK_HARDWARE && 'animate-spin'}`}
          />
          {USE_MOCK_HARDWARE ? 'Viewing Demo Stream' : 'Live Reading Active'}
        </div>
      </div>

      <div>
        <h2 className='text-text-main text-3xl font-black tracking-tight'>
          {currentFlat.flat_name} Energy Report
        </h2>
        <p className='text-text-muted text-sm'>
          Detailed real-time stats collected directly from this flat's solar
          sub-meter node.
        </p>
      </div>

      <div className='grid gap-8 lg:grid-cols-3'>
        {/* Simplified Power Factor Efficiency Card */}
        <div className='border-border-subtle bg-surface flex flex-col items-center justify-center rounded-2xl border p-6 shadow-xs'>
          <h3 className='text-md text-text-main mb-1 self-start font-bold'>
            Electricity Efficiency Score
          </h3>
          <p className='text-text-muted mb-6 self-start text-xs'>
            Shows how effectively this flat's appliances use the solar grid
            system.
          </p>

          <div className='relative flex h-56 w-full items-center justify-center'>
            <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                  data={chartData}
                  cx='50%'
                  cy='50%'
                  innerRadius={64}
                  outerRadius={80}
                  paddingAngle={3}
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
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className='absolute text-center'>
              <p className='text-text-muted text-[10px] font-bold tracking-wider uppercase'>
                Efficiency
              </p>
              <p className='text-brand-success my-0.5 font-mono text-3xl font-black'>
                {pfValue.toFixed(2)}
              </p>
              <p className='text-text-muted text-[11px] font-medium'>
                {pfPercentage}% Stable Usage
              </p>
            </div>
          </div>

          <div className='border-border-subtle mt-4 flex w-full flex-col gap-2.5 border-t pt-4 font-sans text-xs'>
            <div className='flex items-center justify-between'>
              <div className='text-text-muted flex items-center gap-2'>
                <span className='bg-brand-success block h-2.5 w-2.5 rounded-full' />
                Productive Energy Power
              </div>
              <span className='text-text-main font-mono font-bold'>
                {(pfValue * metrics.power).toFixed(1)} W
              </span>
            </div>
            <div className='flex items-center justify-between'>
              <div className='text-text-muted flex items-center gap-2'>
                <span className='block h-2.5 w-2.5 rounded-full bg-slate-200' />
                Line Resistance Draw
              </div>
              <span className='text-text-muted font-mono font-medium'>
                {((1 - pfValue) * metrics.power).toFixed(1)} VAR
              </span>
            </div>
          </div>
        </div>

        {/* Meters Stats Cards Grid */}
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-2'>
          {operationalIndexes.map((metric, i) => (
            <div
              key={i}
              className={`border-border-subtle bg-surface flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all duration-200 hover:shadow-md ${
                metric.highlight ? 'border-emerald-200 bg-emerald-50/30' : ''
              }`}
            >
              <div className='text-text-muted flex items-center gap-2 text-xs font-bold tracking-wider uppercase'>
                {metric.icon}
                {metric.label}
              </div>
              <div
                className={`mt-6 font-mono text-2xl font-black tracking-tight ${
                  metric.highlight ? 'text-brand-success' : 'text-text-main'
                }`}
              >
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
