import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Utensils, 
  ShoppingCart, 
  Calendar, 
  TrendingUp, 
  Star, 
  MapPin, 
  Phone,
  Edit,
  Trash2,
  Eye,
  Plus
} from 'lucide-react';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  address: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  totalOrders: number;
  totalRevenue: number;
  image: string;
}

interface Order {
  id: string;
  restaurantName: string;
  customerName: string;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderDate: string;
  orderNumber: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'staff' | 'owner' | 'admin';
  status: 'active' | 'inactive';
  joinDate: string;
  profilePhoto?: string;
}

const AdminDashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<any>(null);

  // Fetch admin data from API
  useEffect(() => {
    const fetchAdminData = async () => {
      if (!isAuthenticated || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch all admin data in parallel
        const [usersResponse, restaurantsResponse, statsResponse] = await Promise.all([
          apiClient.getAdminUsers(),
          apiClient.getAdminRestaurants(),
          apiClient.getAdminStats()
        ]);

        // Transform users data
        if (usersResponse.data) {
          const transformedUsers: User[] = usersResponse.data.map((user: any) => ({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.email_verified_at ? 'active' : 'inactive',
            joinDate: user.created_at,
            profilePhoto: user.profile_photo_url
          }));
          setUsers(transformedUsers);
        }

        // Transform restaurants data
        if (restaurantsResponse.data) {
          const transformedRestaurants: Restaurant[] = restaurantsResponse.data.map((restaurant: any) => ({
            id: restaurant._id,
            name: restaurant.name,
            cuisine: restaurant.cuisine_type || 'Unknown',
            rating: restaurant.rating || 0,
            address: restaurant.address ? `${restaurant.address.street}, ${restaurant.address.city}` : 'No address',
            phone: restaurant.contact?.phone || 'No phone',
            status: restaurant.settings?.accepts_orders ? 'active' : 'inactive',
            totalOrders: 0, // Will be calculated from orders
            totalRevenue: 0, // Will be calculated from orders
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300'
          }));
          setRestaurants(transformedRestaurants);
        }

        // Set stats
        if (statsResponse.data) {
          setStats(statsResponse.data);
        }

      } catch (error: any) {
        console.error('Error fetching admin data:', error);
        setError(error.response?.data?.message || 'Failed to fetch admin data');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [isAuthenticated, user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'owner':
        return 'bg-blue-100 text-blue-800';
      case 'staff':
        return 'bg-green-100 text-green-800';
      case 'customer':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'preparing':
        return 'bg-orange-100 text-orange-800';
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // CRUD Operations
  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await apiClient.deleteUser(userId);
      setUsers(users.filter(user => user.id !== userId));
    } catch (error: any) {
      console.error('Error deleting user:', error);
      setError(error.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleDeleteRestaurant = async (restaurantId: string) => {
    if (!confirm('Are you sure you want to delete this restaurant?')) return;
    
    try {
      await apiClient.deleteAdminRestaurant(restaurantId);
      setRestaurants(restaurants.filter(restaurant => restaurant.id !== restaurantId));
    } catch (error: any) {
      console.error('Error deleting restaurant:', error);
      setError(error.response?.data?.message || 'Failed to delete restaurant');
    }
  };

  const handleEditUser = async (userId: string, data: Partial<User>) => {
    try {
      const response = await apiClient.updateAdminUser(userId, data);
      if (response.data) {
        setUsers(users.map(user => 
          user.id === userId ? { ...user, ...response.data } : user
        ));
      }
    } catch (error: any) {
      console.error('Error updating user:', error);
      setError(error.response?.data?.message || 'Failed to update user');
    }
  };

  const handleEditRestaurant = async (restaurantId: string, data: Partial<Restaurant>) => {
    try {
      const response = await apiClient.updateAdminRestaurant(restaurantId, data);
      if (response.data) {
        setRestaurants(restaurants.map(restaurant => 
          restaurant.id === restaurantId ? { ...restaurant, ...response.data } : restaurant
        ));
      }
    } catch (error: any) {
      console.error('Error updating restaurant:', error);
      setError(error.response?.data?.message || 'Failed to update restaurant');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your restaurant platform</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex flex-wrap border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <TrendingUp className="inline mr-2" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('restaurants')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'restaurants'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Utensils className="inline mr-2" />
              Restaurants
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'orders'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <ShoppingCart className="inline mr-2" />
              Orders
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'users'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="inline mr-2" />
              Users
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Platform Overview</h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Total Restaurants</p>
                      <p className="text-3xl font-bold">{restaurants.length}</p>
                    </div>
                    <Utensils className="text-3xl text-blue-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Total Orders</p>
                      <p className="text-3xl font-bold">{orders.length}</p>
                    </div>
                    <ShoppingCart className="text-3xl text-green-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">Total Users</p>
                      <p className="text-3xl font-bold">{users.length}</p>
                    </div>
                    <Users className="text-3xl text-purple-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Total Revenue</p>
                      <p className="text-3xl font-bold">${restaurants.reduce((sum, r) => sum + r.totalRevenue, 0).toFixed(2)}</p>
                    </div>
                    <TrendingUp className="text-3xl text-orange-200" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'restaurants' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Restaurants</h2>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                  <Plus className="inline mr-2" />
                  Add Restaurant
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Restaurant</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Cuisine</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Rating</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Orders</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Revenue</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {restaurants.map((restaurant) => (
                      <tr key={restaurant.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={restaurant.image}
                              alt={restaurant.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium text-gray-800">{restaurant.name}</p>
                              <p className="text-sm text-gray-600">{restaurant.address}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{restaurant.cuisine}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-1">
                            <Star className="text-yellow-400" />
                            <span className="font-medium">{restaurant.rating}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(restaurant.status)}`}>
                            {restaurant.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{restaurant.totalOrders}</td>
                        <td className="py-4 px-4 font-semibold text-gray-800">${restaurant.totalRevenue.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button 
                              className="text-blue-600 hover:text-blue-800"
                              title="View Restaurant"
                            >
                              <Eye />
                            </button>
                            <button 
                              className="text-orange-600 hover:text-orange-800"
                              title="Edit Restaurant"
                              onClick={() => {
                                const newName = prompt('Enter new name:', restaurant.name);
                                if (newName && newName !== restaurant.name) {
                                  handleEditRestaurant(restaurant.id, { name: newName });
                                }
                              }}
                            >
                              <Edit />
                            </button>
                            <button 
                              className="text-red-600 hover:text-red-800"
                              title="Delete Restaurant"
                              onClick={() => handleDeleteRestaurant(restaurant.id)}
                            >
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Orders</h2>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                  <Plus className="inline mr-2" />
                  Add Order
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Order #</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Restaurant</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Customer</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Total</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4 font-medium text-gray-800">{order.orderNumber}</td>
                        <td className="py-4 px-4 text-gray-600">{order.restaurantName}</td>
                        <td className="py-4 px-4 text-gray-600">{order.customerName}</td>
                        <td className="py-4 px-4 font-semibold text-gray-800">${order.total.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{formatDate(order.orderDate)}</td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-800">
                              <Eye />
                            </button>
                            <button className="text-orange-600 hover:text-orange-800">
                              <Edit />
                            </button>
                            <button className="text-red-600 hover:text-red-800">
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Users</h2>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                  <Plus className="inline mr-2" />
                  Add User
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Join Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            {user.profilePhoto ? (
                              <img
                                src={user.profilePhoto}
                                alt={user.name}
                                className="w-10 h-10 object-cover rounded-full"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                <Users className="text-gray-600" />
                              </div>
                            )}
                            <span className="font-medium text-gray-800">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{user.email}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{formatDate(user.joinDate)}</td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button 
                              className="text-blue-600 hover:text-blue-800"
                              title="View User"
                            >
                              <Eye />
                            </button>
                            <button 
                              className="text-orange-600 hover:text-orange-800"
                              title="Edit User"
                              onClick={() => {
                                const newName = prompt('Enter new name:', user.name);
                                if (newName && newName !== user.name) {
                                  handleEditUser(user.id, { name: newName });
                                }
                              }}
                            >
                              <Edit />
                            </button>
                            <button 
                              className="text-red-600 hover:text-red-800"
                              title="Delete User"
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;