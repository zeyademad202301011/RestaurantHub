import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isInitialized } = useAuthStore();

  console.log('🛡️ ProtectedRoute - isAuthenticated:', isAuthenticated, 'isInitialized:', isInitialized);

  if (!isInitialized) {
    console.log('⏳ Waiting for auth initialization...');
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    console.log('🚫 Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  console.log('✅ Authenticated, rendering protected content');
  return <>{children}</>;
};

export default ProtectedRoute;

