import { Outlet, Link } from 'react-router';
import { IoFlash } from 'react-icons/io5';
import { Toaster } from 'react-hot-toast';

export default function AppLayout() {
  return (
    <div className='bg-bg-app text-text-main min-h-screen transition-colors duration-300'>
      <Toaster position='top-right' />

      {/* Top Navbar Header */}
      <header className='border-border-subtle bg-surface flex items-center gap-3 border-b p-6 shadow-sm md:px-12'>
        <Link to='/' className='group flex items-center gap-3'>
          <div className='bg-brand-primary rounded-lg p-2 text-white transition-transform group-hover:scale-105'>
            <IoFlash className='text-2xl' />
          </div>
          <div>
            <h1 className='text-text-main text-xl font-bold tracking-tight'>
              VoltShare
            </h1>
            <p className='text-text-muted text-xs'>
              A Smart Multi-Tenant Energy Monitoring Platform
            </p>
          </div>
        </Link>
      </header>

      {/* Main Dynamic Viewport */}
      <main className='mx-auto max-w-7xl p-6 md:p-12'>
        <Outlet />
      </main>
    </div>
  );
}
