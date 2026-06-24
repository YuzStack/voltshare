import type { RouteObject } from 'react-router';

import AppLayout from './components/AppLayout';
import OverviewGrid from './components/OverviewGrid';
import FlatDashboard from './components/FlatDashboard';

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