import { Link } from 'react-router';
import { IoFlash, IoRadioOutline, IoAlertCircleOutline } from 'react-icons/io5';
import { USE_MOCK_HARDWARE } from '../config/hardware';

export default function Header() {
  return (
    <header className='border-border-subtle bg-surface border-b px-6 py-4 shadow-xs md:px-12'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-4'>
        <Link to='/' className='group flex items-center gap-3'>
          <div className='bg-brand-primary rounded-lg p-2 text-white transition-transform group-hover:scale-105'>
            <IoFlash className='text-xl' />
          </div>
          <div>
            <h1 className='text-text-main text-lg leading-tight font-bold tracking-tight'>
              VoltShare
            </h1>
            <p className='text-text-muted hidden text-xs font-medium tracking-wide sm:block'>
              An IoT-Based Smart Sub-Metering System for Multi-Flat Solar
              Powered Buildings
            </p>
          </div>
        </Link>

        {/* Dynamic Connection Status Tag */}
        {USE_MOCK_HARDWARE ? (
          <div className='inline-flex animate-pulse items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-600'>
            <IoAlertCircleOutline className='text-sm' /> Demo Mode (Simulated
            Data)
          </div>
        ) : (
          <div className='text-brand-success inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold'>
            <IoRadioOutline className='animate-spin text-sm' /> Connected Live
            to Meters
          </div>
        )}
      </div>
    </header>
  );
}
