import { CatalogPage } from '@pages/catalog/CatalogPage';
import { NotFoundPage } from '@pages/notFound/NotFoundPage';
import { PublishPage } from '@pages/publish/PublishPage';
import { AppShell } from '@shared/components/layout/AppShell';
import { PATHS } from '@shared/lib/paths';
import { createBrowserRouter, type RouteObject } from 'react-router';
import { RouteError } from './RouteError';

export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          {
            path: PATHS.catalog,
            element: <CatalogPage />,
            children: [{ path: PATHS.publish, element: <PublishPage /> }],
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
