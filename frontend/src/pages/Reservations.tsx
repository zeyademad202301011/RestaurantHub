import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, Clock, Users, MapPin, Phone, CheckCircle, XCircle, Edit } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  time: string;
  partySize: number;
  status: 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled' | 'checked_in';
  specialRequests?: string;
  contactName: string;
  contactPhone: string;
  tableNumber?: string;
  reservationNumber: string;
}

const Reservations: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuthStore();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [filteredReservations, setFilteredReservations] = useState<Reservation[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNewReservation, setShowNewReservation] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Reservation form state
  const [reservationForm, setReservationForm] = useState({
    restaurant_id: '',
    table_id: '',
    reservation_date: '',
    reservation_time: '',
    party_size: 2,
    special_requests: '',
    contact_phone: user?.phone || ''
  });
  const [availableTables, setAvailableTables] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [restaurants, setRestaurants] = useState<any[]>([]);

  // Fetch reservations from API
  useEffect(() => {
    const fetchReservations = async () => {
      if (!isAuthenticated || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await apiClient.getReservations();
        
        if (response.success) {
          // Transform API data to match our interface
          const transformedReservations: Reservation[] = response.data.map((reservation: any) => ({
            id: reservation._id,
            restaurantId: reservation.restaurant_id,
            restaurantName: reservation.restaurant?.name || 'Unknown Restaurant',
        restaurantImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300',
            date: reservation.reservation_date,
            time: reservation.reservation_time,
            partySize: reservation.party_size,
            status: reservation.status || 'pending',
            specialRequests: reservation.special_requests,
            contactName: user.name,
            contactPhone: reservation.contact_phone,
            tableNumber: reservation.table?.table_number,
            reservationNumber: reservation._id.substring(-8)
          }));
          
          setReservations(transformedReservations);
          setFilteredReservations(transformedReservations);
        } else {
          setError('Failed to fetch reservations');
        }
      } catch (error: any) {
        console.error('Error fetching reservations:', error);
        if (error.response?.status === 401) {
          setError('Authentication failed. Please log in again.');
          // Redirect to login after a delay
    setTimeout(() => {
            window.location.href = '/login';
          }, 2000);
        } else {
          setError(error.response?.data?.message || 'Failed to fetch reservations');
        }
      } finally {
      setLoading(false);
      }
    };

    fetchReservations();
  }, [isAuthenticated, user]);

  // Fetch restaurants and set default restaurant ID
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await apiClient.getRestaurants();
        if (response.success && response.data.length > 0) {
          setRestaurants(response.data);
          // Set the first restaurant as default if no restaurant is specified in URL
          const restaurantFromUrl = searchParams.get('restaurant');
          if (!restaurantFromUrl) {
            setReservationForm(prev => ({
              ...prev,
              restaurant_id: response.data[0]._id
            }));
          } else {
            setReservationForm(prev => ({
              ...prev,
              restaurant_id: restaurantFromUrl
            }));
          }
        }
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      }
    };

    fetchRestaurants();
  }, [searchParams]);

  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredReservations(reservations);
    } else {
      setFilteredReservations(reservations.filter(reservation => reservation.status === statusFilter));
    }
  }, [statusFilter, reservations]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-yellow-500" />;
              case 'confirmed':
          return <CheckCircle className="text-green-500" />;
        case 'seated':
          return <Users className="text-blue-500" />;
        case 'completed':
          return <CheckCircle className="text-green-500" />;
        case 'cancelled':
          return <XCircle className="text-red-500" />;
        default:
          return <Clock className="text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'confirmed':
        return 'Confirmed';
      case 'seated':
        return 'Seated';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'seated':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleCheckIn = async (reservationId: string) => {
    try {
      // API call to check in
      console.log('Checking in reservation:', reservationId);
      // Update local state
      setReservations(prev => prev.map(r => 
        r.id === reservationId ? { ...r, status: 'checked_in' } : r
      ));
    } catch (error) {
      console.error('Error checking in:', error);
    }
  };

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Validate form data
    if (!reservationForm.restaurant_id) {
      setError('Please select a restaurant');
      setIsSubmitting(false);
      return;
    }
    if (!reservationForm.reservation_date) {
      setError('Please select a date');
      setIsSubmitting(false);
      return;
    }
    if (!reservationForm.reservation_time) {
      setError('Please select a time');
      setIsSubmitting(false);
      return;
    }
    if (reservationForm.party_size < 1) {
      setError('Party size must be at least 1');
      setIsSubmitting(false);
      return;
    }

    console.log('Submitting reservation with data:', reservationForm);

    try {
      const response = await apiClient.createReservation(reservationForm);
      console.log('Reservation response:', response);
      
      if (response.success) {
        // Refresh reservations list
        const reservationsResponse = await apiClient.getReservations();
        if (reservationsResponse.success) {
          const transformedReservations: Reservation[] = reservationsResponse.data.map((reservation: any) => ({
            id: reservation._id,
            restaurantId: reservation.restaurant_id,
            restaurantName: reservation.restaurant?.name || 'Unknown Restaurant',
            restaurantImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300',
            date: reservation.reservation_date,
            time: reservation.reservation_time,
            partySize: reservation.party_size,
            status: reservation.status || 'pending',
            specialRequests: reservation.special_requests,
            contactName: user?.name || '',
            contactPhone: reservation.contact_phone,
            tableNumber: reservation.table?.table_number,
            reservationNumber: reservation._id.substring(-8)
          }));
          
          setReservations(transformedReservations);
          setFilteredReservations(transformedReservations);
        }
        
        setShowNewReservation(false);
        // Reset form
        setReservationForm({
          restaurant_id: restaurants.length > 0 ? restaurants[0]._id : '',
          table_id: '',
          reservation_date: '',
          reservation_time: '',
          party_size: 2,
          special_requests: '',
          contact_phone: user?.phone || ''
        });
      } else {
        setError(response.message || 'Failed to create reservation');
      }
    } catch (error: any) {
      console.error('Reservation creation failed:', error);
      if (error.response?.status === 401) {
        setError('Authentication failed. Please log in again.');
        // Redirect to login after a delay
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        setError(error.response?.data?.message || 'Failed to create reservation. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormChange = (field: string, value: any) => {
    setReservationForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleModify = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowDetailModal(true);
  };

  const handleCancel = async (reservationId: string) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        // API call to cancel
        console.log('Cancelling reservation:', reservationId);
        // Update local state
        setReservations(prev => prev.map(r => 
          r.id === reservationId ? { ...r, status: 'cancelled' } : r
        ));
      } catch (error) {
        console.error('Error cancelling:', error);
      }
    }
  };

  const handleViewDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowDetailModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your reservations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">My Reservations</h1>
              <p className="text-gray-600">Manage your table reservations</p>
            </div>
            <button
              onClick={() => setShowNewReservation(true)}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
                              <Calendar className="inline mr-2" />
              New Reservation
            </button>
          </div>
        </div>

        {/* Status Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Reservations
            </button>
            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                statusFilter === 'pending'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setStatusFilter('confirmed')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                statusFilter === 'confirmed'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Confirmed
            </button>
            <button
              onClick={() => setStatusFilter('seated')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                statusFilter === 'seated'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Seated
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                statusFilter === 'completed'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Reservations List */}
        <div className="space-y-6">
          {filteredReservations.map((reservation) => (
            <div key={reservation.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Reservation Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={reservation.restaurantImage}
                      alt={reservation.restaurantName}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{reservation.restaurantName}</h3>
                      <p className="text-gray-600">Reservation #{reservation.reservationNumber}</p>
                      <p className="text-sm text-gray-500">{reservation.contactName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                      {getStatusText(reservation.status)}
                    </span>
                    <div className="text-2xl">
                      {getStatusIcon(reservation.status)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Date & Time</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="text-gray-400" />
                        {formatDate(reservation.date)}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="text-gray-400" />
                        {formatTime(reservation.time)}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Party Details</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users className="text-gray-400" />
                        {reservation.partySize} people
                      </div>
                      {reservation.tableNumber && (
                        <div className="flex items-center gap-2">
                          <MapPin className="text-gray-400" />
                          Table {reservation.tableNumber}
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Contact</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Phone className="text-gray-400" />
                        {reservation.contactPhone}
                      </div>
                    </div>
                  </div>
                </div>

                {reservation.specialRequests && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Special Requests</h4>
                    <p className="text-gray-600 italic">"{reservation.specialRequests}"</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/restaurants/${reservation.restaurantId}`}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    View Restaurant
                  </Link>
                  {reservation.status === 'confirmed' && (
                    <button 
                      onClick={() => handleCheckIn(reservation.id)}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="inline mr-2" />
                      Check In
                    </button>
                  )}
                  {reservation.status === 'pending' && (
                    <button 
                      onClick={() => handleModify(reservation)}
                      className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors"
                    >
                      <Edit className="inline mr-2" />
                      Modify
                    </button>
                  )}
                  {reservation.status === 'pending' && (
                    <button 
                      onClick={() => handleCancel(reservation.id)}
                      className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <XCircle className="inline mr-2" />
                      Cancel
                    </button>
                  )}
                  <button 
                    onClick={() => handleViewDetails(reservation)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {filteredReservations.length === 0 && !loading && !error && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No reservations found</h3>
              <p className="text-gray-600 mb-6">
                {statusFilter === 'all' 
                  ? "You haven't made any reservations yet"
                  : `No ${statusFilter} reservations found`
                }
              </p>
              <button
                onClick={() => setShowNewReservation(true)}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Make a Reservation
              </button>
            </div>
          )}
        </div>

        {/* New Reservation Modal */}
        {showNewReservation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">New Reservation</h3>
                <button
                  onClick={() => setShowNewReservation(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="text-xl" />
                </button>
              </div>
              <p className="text-gray-600 mb-6">
                Make a new table reservation
              </p>
              
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleReservationSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant</label>
                  <select
                    value={reservationForm.restaurant_id}
                    onChange={(e) => handleFormChange('restaurant_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  >
                    <option value="">Select a restaurant</option>
                    {restaurants.map((restaurant) => (
                      <option key={restaurant._id} value={restaurant._id}>
                        {restaurant.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={reservationForm.reservation_date}
                      onChange={(e) => handleFormChange('reservation_date', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input
                      type="time"
                      value={reservationForm.reservation_time}
                      onChange={(e) => handleFormChange('reservation_time', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
                  <select
                    value={reservationForm.party_size}
                    onChange={(e) => handleFormChange('party_size', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    required
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(size => (
                      <option key={size} value={size}>{size} {size === 1 ? 'person' : 'people'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    value={reservationForm.contact_phone}
                    onChange={(e) => handleFormChange('contact_phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests (Optional)</label>
                  <textarea
                    value={reservationForm.special_requests}
                    onChange={(e) => handleFormChange('special_requests', e.target.value)}
                    placeholder="Any special requests or notes..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                <button
                    type="button"
                  onClick={() => setShowNewReservation(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Reservation'}
                  </button>
              </div>
              </form>
            </div>
          </div>
        )}

        {/* Reservation Detail Modal */}
        {showDetailModal && selectedReservation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">Reservation Details</h3>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="text-xl" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <img 
                    src={selectedReservation.restaurantImage} 
                    alt={selectedReservation.restaurantName}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{selectedReservation.restaurantName}</h4>
                    <p className="text-sm text-gray-600">Reservation #{selectedReservation.reservationNumber}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <p className="text-gray-800">{formatDate(selectedReservation.date)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <p className="text-gray-800">{formatTime(selectedReservation.time)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
                    <p className="text-gray-800">{selectedReservation.partySize} people</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReservation.status)}`}>
                      {getStatusIcon(selectedReservation.status)}
                      <span className="ml-1">{getStatusText(selectedReservation.status)}</span>
                    </span>
                  </div>
                </div>

                {selectedReservation.specialRequests && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                    <p className="text-gray-800 italic">"{selectedReservation.specialRequests}"</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name</label>
                    <p className="text-gray-800">{selectedReservation.contactName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                    <p className="text-gray-800">{selectedReservation.contactPhone}</p>
                  </div>
                </div>

                {selectedReservation.tableNumber && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Table Number</label>
                    <p className="text-gray-800">{selectedReservation.tableNumber}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <Link
                  to={`/restaurants/${selectedReservation.restaurantId}`}
                  className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-center"
                >
                  View Restaurant
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reservations;

