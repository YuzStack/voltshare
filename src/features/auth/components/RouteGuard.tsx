import { Navigate, Outlet } from 'react-router';
import { useAuth } from './AuthProvider';

export default function RouteGuard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className='bg-bg-app flex min-h-screen items-center justify-center'>
        <p className='text-text-muted animate-pulse font-medium'>
          Verifying security token clearance...
        </p>
      </div>
    );
  }

  // If unauthorized, redirect to login page instantly
  if (!user) {
    return <Navigate to='/login' replace />;
  }

  // If authorized, render the sub-routes (AppLayout and child views) via Outlet
  return <Outlet />;
}
