import type { RouteObject } from 'react-router';

import AppLayout from './components/AppLayout';
import OverviewGrid from './features/dashboard/components/OverviewGrid';
import FlatDashboard from './features/dashboard/components/FlatDashboard';
import SettingsPanel from './features/settings/components/SettingsPanel';
import SignIn from './features/auth/components/SignIn';
import RouteGuard from './features/auth/components/RouteGuard'; // Import guard

const routes: RouteObject[] = [
  {
    // Public route
    path: '/login',
    element: <SignIn />,
  },
  {
    // Protected route wrapper block
    element: <RouteGuard />,
    children: [
      {
        path: '/',
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <OverviewGrid />,
          },
          {
            path: 'flat/:id',
            element: <FlatDashboard />,
          },
          {
            path: 'settings',
            element: <SettingsPanel />,
          },
        ],
      },
    ],
  },
];

export default routes;
