import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { AuthResponse, ApiResponse, Restaurant, User, Message, Favorite, Order, Reservation } from '@/types';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    const configuredBaseUrl = (import.meta as any)?.env?.VITE_API_BASE_URL as string | undefined;
    const baseURL = configuredBaseUrl && configuredBaseUrl.trim().length > 0
      ? configuredBaseUrl
      : '/api/v1';

    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log('🔐 Adding token to request:', token.substring(0, 20) + '...');
        } else {
          console.log('⚠️ No token found in localStorage');
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        console.log('🚨 API Error:', error.response?.status, error.response?.data);
        if (error.response?.status === 401) {
          console.log('🔒 401 Unauthorized - Token expired or invalid');
          console.log('📍 Current path:', window.location.pathname);
          
          // Clear authentication state
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          
          // Dispatch custom event to notify components
          window.dispatchEvent(new CustomEvent('auth:logout'));
          
          console.log('⚠️ Authentication failed - components should handle redirect');
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: { name: string; email: string; password: string; role: string }): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async login(data: { email: string; password: string }): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
  }

  async getProfile(): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>('/profile');
    return response.data;
  }

  async updateProfile(data: any): Promise<ApiResponse<any>> {
    const response = await this.client.put<ApiResponse<any>>('/profile', data);
    return response.data;
  }

  async uploadProfilePhoto(photo: File): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('photo', photo);

    const response = await this.client.post<ApiResponse<any>>('/profile/photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async getPublicProfile(id: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/profile/${id}`);
    return response.data;
  }

  // Restaurant endpoints
  async getRestaurants(params?: Record<string, any>): Promise<ApiResponse<Restaurant[]>> {
    const response = await this.client.get<ApiResponse<Restaurant[]>>('/restaurants', { params });
    return response.data;
  }

  async getRestaurant(id: string): Promise<ApiResponse<Restaurant>> {
    const response = await this.client.get<ApiResponse<Restaurant>>(`/restaurants/${id}`);
    return response.data;
  }

  async createRestaurant(data: any): Promise<ApiResponse<Restaurant>> {
    const response = await this.client.post<ApiResponse<Restaurant>>('/restaurants', data);
    return response.data;
  }

  async updateRestaurant(id: string, data: any): Promise<ApiResponse<Restaurant>> {
    const response = await this.client.put<ApiResponse<Restaurant>>(`/restaurants/${id}`, data);
    return response.data;
  }

  async deleteRestaurant(id: string): Promise<void> {
    await this.client.delete(`/restaurants/${id}`);
  }

  async searchRestaurants(query: string): Promise<ApiResponse<Restaurant[]>> {
    const response = await this.client.get<ApiResponse<Restaurant[]>>('/restaurants/search', { params: { q: query } });
    return response.data;
  }

  // Menu endpoints
  async getMenuCategories(restaurantId: string): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/restaurants/${restaurantId}/menu/categories`);
    return response.data;
  }

  async getMenuItems(restaurantId: string, params?: Record<string, any>): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/restaurants/${restaurantId}/menu/items`, { params });
    return response.data;
  }

  async getMenuItem(restaurantId: string, itemId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/restaurants/${restaurantId}/menu/items/${itemId}`);
    return response.data;
  }

  async createMenuItem(restaurantId: string, data: FormData): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>(`/restaurants/${restaurantId}/menu/items`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async updateMenuItem(restaurantId: string, itemId: string, data: FormData): Promise<ApiResponse<any>> {
    const response = await this.client.put<ApiResponse<any>>(`/restaurants/${restaurantId}/menu/items/${itemId}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async deleteMenuItem(restaurantId: string, itemId: string): Promise<void> {
    await this.client.delete(`/restaurants/${restaurantId}/menu/items/${itemId}`);
  }

  // Order endpoints
  async getOrders(params?: Record<string, any>): Promise<ApiResponse<Order[]>> {
    const response = await this.client.get<ApiResponse<Order[]>>('/orders', { params });
    return response.data;
  }

  async createOrder(data: any): Promise<ApiResponse<Order>> {
    const response = await this.client.post<ApiResponse<Order>>('/orders', data);
    return response.data;
  }

  async getOrder(id: string): Promise<ApiResponse<Order>> {
    const response = await this.client.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data;
  }

  async updateOrderStatus(id: string, status: string): Promise<ApiResponse<Order>> {
    const response = await this.client.patch<ApiResponse<Order>>(`/orders/${id}/status`, { status });
    return response.data;
  }

  // Reservation endpoints
  async getReservations(params?: Record<string, any>): Promise<ApiResponse<Reservation[]>> {
    const response = await this.client.get<ApiResponse<Reservation[]>>('/reservations', { params });
    return response.data;
  }

  async createReservation(data: any): Promise<ApiResponse<Reservation>> {
    const response = await this.client.post<ApiResponse<Reservation>>('/reservations', data);
    return response.data;
  }

  async getReservation(id: string): Promise<ApiResponse<Reservation>> {
    const response = await this.client.get<ApiResponse<Reservation>>(`/reservations/${id}`);
    return response.data;
  }

  async updateReservation(id: string, data: any): Promise<ApiResponse<Reservation>> {
    const response = await this.client.put<ApiResponse<Reservation>>(`/reservations/${id}`, data);
    return response.data;
  }

  async cancelReservation(id: string): Promise<void> {
    await this.client.delete(`/reservations/${id}`);
  }

  // Favorite endpoints
  async getFavorites(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/favorites');
    return response.data;
  }

  async addFavorite(restaurantId: string): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>('/favorites', { restaurant_id: restaurantId });
    return response.data;
  }

  async removeFavorite(id: string): Promise<void> {
    await this.client.delete(`/favorites/${id}`);
  }

  // Message endpoints
  async getMessages(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/messages');
    return response.data;
  }

  async getUserMessages(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/messages');
    return response.data;
  }

  async getUnreadCount(): Promise<ApiResponse<{ unread_count: number }>> {
    const response = await this.client.get<ApiResponse<{ unread_count: number }>>('/messages/unread-count');
    return response.data;
  }

  async markMessageAsRead(messageId: string): Promise<ApiResponse<any>> {
    const response = await this.client.patch<ApiResponse<any>>(`/messages/${messageId}/read`);
    return response.data;
  }

  async markAllMessagesAsRead(): Promise<ApiResponse<any>> {
    const response = await this.client.patch<ApiResponse<any>>('/messages/mark-all-read');
    return response.data;
  }

  async getOrderMessages(orderId: string): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/orders/${orderId}/messages`);
    return response.data;
  }

  async sendOrderCompletionMessage(orderId: string, data: { status: string; message?: string }): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>(`/orders/${orderId}/send-message`, data);
    return response.data;
  }

  async sendMessage(data: { receiver_id: string; restaurant_id?: string; content: string }): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>('/messages', data);
    return response.data;
  }

  // File upload endpoints
  async uploadFiles(files: File[], type: string, restaurantId?: string): Promise<ApiResponse<string[]>> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files[]', file);
    });
    formData.append('type', type);
    if (restaurantId) {
      formData.append('restaurant_id', restaurantId);
    }

    const response = await this.client.post<ApiResponse<string[]>>('/files/batch', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  // Admin endpoints
  async getAdminUsers(): Promise<ApiResponse<User[]>> {
    const response = await this.client.get<ApiResponse<User[]>>('/admin/users');
    return response.data;
  }

  async getAdminRestaurants(): Promise<ApiResponse<Restaurant[]>> {
    const response = await this.client.get<ApiResponse<Restaurant[]>>('/admin/restaurants');
    return response.data;
  }

  async getAdminMessages(): Promise<ApiResponse<Message[]>> {
    const response = await this.client.get<ApiResponse<Message[]>>('/admin/messages');
    return response.data;
  }

  async getAdminFavorites(): Promise<ApiResponse<Favorite[]>> {
    const response = await this.client.get<ApiResponse<Favorite[]>>('/admin/favorites');
    return response.data;
  }

  async getAdminStats(): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>('/admin/stats');
    return response.data;
  }

  // Admin delete endpoints
  async deleteUser(userId: string): Promise<void> {
    await this.client.delete(`/admin/users/${userId}`);
  }

  async deleteAdminRestaurant(restaurantId: string): Promise<void> {
    await this.client.delete(`/admin/restaurants/${restaurantId}`);
  }

  async deleteMessage(messageId: string): Promise<void> {
    await this.client.delete(`/admin/messages/${messageId}`);
  }

  async deleteFavorite(favoriteId: string): Promise<void> {
    await this.client.delete(`/admin/favorites/${favoriteId}`);
  }

  // Admin user management
  async getAdminUser(userId: string): Promise<ApiResponse<User>> {
    const response = await this.client.get<ApiResponse<User>>(`/admin/users/${userId}`);
    return response.data;
  }

  async updateAdminUser(userId: string, data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await this.client.put<ApiResponse<User>>(`/admin/users/${userId}`, data);
    return response.data;
  }

  async updateAdminRestaurant(restaurantId: string, data: Partial<Restaurant>): Promise<ApiResponse<Restaurant>> {
    const response = await this.client.put<ApiResponse<Restaurant>>(`/admin/restaurants/${restaurantId}`, data);
    return response.data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;

