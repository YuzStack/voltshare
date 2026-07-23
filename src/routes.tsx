import type { RouteObject } from 'react-router';

import AppLayout from './components/AppLayout';
import OverviewGrid from './features/dashboard/overview-dashboard/OverviewGrid';
import FlatDashboard from './features/dashboard/flat-dashboard/FlatDashboard';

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
    ],
  },
];

export default routes;
