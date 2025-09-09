import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { useAuthStore } from '@/stores/authStore';

// Components
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Pages
import Home from '@/pages/Home';
import Restaurants from '@/pages/Restaurants';
import Menu from '@/pages/Menu';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Profile from '@/pages/Profile';
import MyOrders from '@/pages/MyOrders';
import Messages from '@/pages/Messages';
import Reservations from '@/pages/Reservations';
import AdminDashboard from '@/pages/AdminDashboard';
import Checkout from '@/pages/Checkout';
import AboutUs from '@/pages/AboutUs';
import Careers from '@/pages/Careers';
import Press from '@/pages/Press';
import Blog from '@/pages/Blog';
import CustomerSupport from '@/pages/CustomerSupport';
import PartnerWithUs from '@/pages/PartnerWithUs';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import CookiePolicy from '@/pages/CookiePolicy';
import AccessibilityPage from '@/pages/Accessibility';
import RoleProtectedRoute from '@/components/RoleProtectedRoute';
import ProtectedRoute from '@/components/ProtectedRoute';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const { isDark, setTheme } = useThemeStore();
  const { isAuthenticated, getProfile, initializeAuth, isInitialized } = useAuthStore();

  // Apply theme to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme-storage');
    if (savedTheme) {
      try {
        const parsed = JSON.parse(savedTheme);
        setTheme(parsed.state?.isDark || false);
      } catch (error) {
        console.error('Error parsing theme from localStorage:', error);
      }
    }
  }, [setTheme]);

  // Initialize authentication state on app startup
  useEffect(() => {
    const cleanup = initializeAuth();
    return cleanup; // Cleanup function
  }, [initializeAuth]);

  // Validate token and fetch profile when authentication is initialized
  useEffect(() => {
    if (isInitialized) {
      const token = localStorage.getItem('auth_token');
      if (token && !isAuthenticated) {
        // Try to validate the token by fetching profile
        getProfile().catch((error) => {
          console.error('Token validation failed:', error);
          // If token is invalid, clear it
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
        });
      }
    }
  }, [isInitialized, getProfile]); // Removed isAuthenticated from dependencies

  return (
    <QueryClientProvider client={queryClient}>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/restaurants" element={<Restaurants />} />
              <Route path="/restaurants/:restaurantId" element={<Menu />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Company Pages */}
              <Route path="/about" element={<AboutUs />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/press" element={<Press />} />
              <Route path="/blog" element={<Blog />} />
              
              {/* Support Pages */}
              <Route path="/support" element={<CustomerSupport />} />
              <Route path="/partner" element={<PartnerWithUs />} />
              
              {/* Legal Pages */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/accessibility" element={<AccessibilityPage />} />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/my-orders" element={
                <ProtectedRoute>
                  <MyOrders />
                </ProtectedRoute>
              } />
              <Route path="/messages" element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } />
              <Route path="/reservations" element={
                <ProtectedRoute>
                  <Reservations />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <RoleProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </RoleProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;

