import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ItemsProvider } from './context/ItemsContext';
import { AuthProvider } from './context/AuthContext';
import '../styles/index.css';

export default function App() {
  return (
    <AuthProvider>
      <ItemsProvider>
        <RouterProvider router={router} />
      </ItemsProvider>
    </AuthProvider>
  );
}