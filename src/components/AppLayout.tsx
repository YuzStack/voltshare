import { Outlet } from 'react-router';
import { Toaster } from 'react-hot-toast';

import Header from './Header';

export default function AppLayout() {
  return (
    <div className='bg-bg-app text-text-main min-h-screen transition-colors duration-300'>
      <Toaster position='top-center' />
      <Header />

      <main className='mx-auto max-w-7xl p-6 md:p-12'>
        <Outlet />
      </main>
    </div>
  );
}
