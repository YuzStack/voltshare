import { Link, useLocation } from 'react-router';
import {
  IoFlash,
  IoSettingsOutline,
  IoGridOutline,
  IoLogOutOutline,
} from 'react-icons/io5';

import { supabase } from '../lib/supabase';

export default function Header() {
  const location = useLocation();
  const isSettingsPage = location.pathname === '/settings';

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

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
            <p className='text-text-muted hidden text-[11px] sm:block'>
              Smart Multi-Tenant Energy Overview Platform
            </p>
          </div>
        </Link>

        <nav className='flex items-center gap-2'>
          {isSettingsPage ? (
            <Link
              to='/'
              className='bg-bg-app border-border-subtle text-text-main flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold shadow-xs transition-all hover:bg-slate-100'
            >
              <IoGridOutline className='text-brand-primary text-sm' />
              Dashboard
            </Link>
          ) : (
            <Link
              to='/settings'
              className='bg-bg-app border-border-subtle text-text-main flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold shadow-xs transition-all hover:bg-slate-100'
            >
              <IoSettingsOutline className='text-text-muted text-sm' />
              Settings
            </Link>
          )}

          {/* Secure Sign Out Button Action */}
          <button
            onClick={handleSignOut}
            className='flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 shadow-xs transition-all hover:bg-red-100'
          >
            <IoLogOutOutline className='text-sm' />
            Exit
          </button>
        </nav>
      </div>
    </header>
  );
}
