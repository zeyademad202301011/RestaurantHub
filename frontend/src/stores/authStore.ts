import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { apiClient } from '@/lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
  getProfile: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  uploadProfilePhoto: (photo: File) => Promise<void>;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
  initializeAuth: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      isInitialized: false, // Add initialization flag

      // Actions
      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.login({ email, password });
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      register: async (name: string, email: string, password: string, role: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.register({ name, email, password, role });
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Registration failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        try {
          await apiClient.logout();
        } catch (error) {
          // Continue with logout even if API call fails
          console.error('Logout API error:', error);
        } finally {
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
        }
      },

      getProfile: async () => {
        set({ isLoading: true, error: null });
        console.log('🔍 Fetching profile...');
        try {
          const response = await apiClient.getProfile();
          console.log('✅ Profile fetched successfully:', response.data);
          set({
            user: response.data,
            isLoading: false,
            error: null,
          });
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error: any) {
          console.error('❌ Failed to fetch profile:', error);
          set({
            error: error.response?.data?.message || 'Failed to fetch profile',
            isLoading: false,
          });
          throw error;
        }
      },

      updateProfile: async (data: any) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.updateProfile(data);
          set({
            user: response.data,
            isLoading: false,
            error: null,
          });
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Failed to update profile',
            isLoading: false,
          });
          throw error;
        }
      },

      uploadProfilePhoto: async (photo: File) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.uploadProfilePhoto(photo);
          set((state) => ({
            user: state.user ? { ...state.user, profilePhoto: response.data.profilePhoto } : null,
            isLoading: false,
            error: null,
          }));
          // Update localStorage with the new user data
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          const updatedUser = { ...currentUser, profilePhoto: response.data.profilePhoto };
          localStorage.setItem('user', JSON.stringify(updatedUser));
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Failed to upload profile photo',
            isLoading: false,
          });
          throw error;
        }
      },

      clearError: () => set({ error: null }),
      setLoading: (loading: boolean) => set({ isLoading: loading }),
      
      // Method to clear authentication state (called when token is invalid)
      clearAuth: () => {
        console.log('🧹 Clearing authentication state');
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      },
      
      initializeAuth: () => {
        const token = localStorage.getItem('auth_token');
        const user = localStorage.getItem('user');

        console.log('🔍 Initializing auth - Token:', token ? 'exists' : 'missing', 'User:', user ? 'exists' : 'missing');

        if (token && user) {
          try {
            const userData = JSON.parse(user);
            console.log('✅ Setting authenticated state with user:', userData.name);
            set({
              user: userData,
              token: token,
              isAuthenticated: true,
              isInitialized: true,
            });
          } catch (error) {
            console.error('Error parsing user data:', error);
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            set({ isInitialized: true });
          }
        } else {
          console.log('❌ No token or user found, setting unauthenticated state');
          set({ isInitialized: true });
        }

        // Listen for auth logout events
        const handleAuthLogout = () => {
          console.log('🔔 Received auth logout event');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        };

        window.addEventListener('auth:logout', handleAuthLogout);
        
        // Return cleanup function
        return () => {
          window.removeEventListener('auth:logout', handleAuthLogout);
        };
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        isInitialized: state.isInitialized,
      }),
    }
  )
);

