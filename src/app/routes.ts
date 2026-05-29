import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { LostItems } from './pages/LostItems';
import { FoundItems } from './pages/FoundItems';
import { ItemDetail } from './pages/ItemDetail';
import { ReportItem } from './pages/ReportItem';
import { Admin } from './pages/Admin';
import { AdminLogin } from './pages/AdminLogin';
import { UserAuth } from './pages/UserAuth';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'lost', Component: LostItems },
      { path: 'found', Component: FoundItems },
      { path: 'item/:id', Component: ItemDetail },
      { path: 'report', Component: ReportItem },
      { path: 'login', Component: UserAuth },
      { path: '*', Component: NotFound },
    ],
  },
  {
    path: '/admin',
    children: [
      { index: true, Component: Admin },
      { path: 'login', Component: AdminLogin },
    ],
  },
]);