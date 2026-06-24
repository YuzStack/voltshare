import type { RouteObject } from 'react-router';

import AppLayout from './components/AppLayout';
import OverviewGrid from './features/dashboard/components/OverviewGrid';
import FlatDashboard from './features/dashboard/components/FlatDashboard';
import SettingsPanel from './features/settings/components/SettingsPanel';

const routes: RouteObject[] = [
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
];

export default routes;
