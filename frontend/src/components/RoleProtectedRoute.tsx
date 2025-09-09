import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

interface RoleProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: ('customer' | 'staff' | 'owner' | 'admin')[];
  fallbackPath?: string;
}

const RoleProtectedRoute: React.FC<RoleProtectedRouteProps> = ({ 
  children, 
  allowedRoles, 
  fallbackPath = '/' 
}) => {
  const { isAuthenticated, isInitialized, user } = useAuthStore();

  console.log('🛡️ RoleProtectedRoute - isAuthenticated:', isAuthenticated, 'isInitialized:', isInitialized, 'user role:', user?.role);

  if (!isInitialized) {
    console.log('⏳ Waiting for auth initialization...');
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    console.log('🚫 Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    console.log('🚫 Role not allowed, redirecting to fallback');
    return <Navigate to={fallbackPath} replace />;
  }

  console.log('✅ Role access granted');
  return <>{children}</>;
};

export default RoleProtectedRoute;
