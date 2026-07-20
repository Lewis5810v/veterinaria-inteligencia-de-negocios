import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'sonner';
import PublicLayout from './components/PublicLayout';
import Inicio from './pages/Inicio';
import Contacto from './pages/Contacto';
import SobreNosotros from './pages/SobreNosotros';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Catalog from './pages/Catalog';
import CatalogMascotas from './pages/CatalogMascotas';

const queryClient = new QueryClient();

function ProtectedRoute({ children, adminOnly }) {
  const { user, isExpired } = useAuth();
  if (!user || isExpired) return <Navigate to="/login" replace />;
  if (adminOnly && user.rol !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}

function GuestRoute({ children }) {
  const { user, isExpired } = useAuth();
  if (user && !isExpired) return <Navigate to={user.rol === 'ADMIN' ? '/dashboard' : '/'} replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><Inicio /></PublicLayout>} />
      <Route path="/sobre-nosotros" element={<PublicLayout><SobreNosotros /></PublicLayout>} />
      <Route path="/contacto" element={<PublicLayout><Contacto /></PublicLayout>} />
      <Route path="/catalog" element={<ProtectedRoute><Catalog /></ProtectedRoute>} />
      <Route path="/mascotas" element={<CatalogMascotas />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <Toaster position="top-right" richColors />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
