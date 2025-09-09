import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, Trash2, BookOpen, Briefcase } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Favorite } from '@/types';
import { formatCurrency, formatRelativeTime } from '@/utils';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

const Favorites = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  const { data: favoritesResponse, isLoading, error } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => apiClient.getFavorites(),
    enabled: isAuthenticated, // Only fetch if user is authenticated
    retry: false, // Don't retry on error
  });

  // Debug: Log error if any
  if (error) {
    console.error('Favorites page error:', error);
  }

  const removeFavoriteMutation = useMutation({
    mutationFn: (favoriteId: string) => apiClient.removeFavorite(favoriteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  const favorites = favoritesResponse?.data || [];

  const handleRemoveFavorite = (favoriteId: string) => {
    if (!favoriteId) {
      console.error('Cannot remove favorite: missing favorite ID');
      return;
    }
    removeFavoriteMutation.mutate(favoriteId);
  };

  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <Heart className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Please log in</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              You need to be logged in to view your favorites.
            </p>
            <Link
              to="/login"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading favorites...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-red-600 dark:text-red-400 mb-4">
            <Heart className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Error loading favorites</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Something went wrong while fetching your favorites. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            My Favorites
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your saved job opportunities
          </p>
        </div>

        {/* Favorites Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* No Favorites */}
        {favorites.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <Heart className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No favorites yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start browsing jobs and save the ones that interest you.
              </p>
              <Link
                to="/jobs"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Briefcase className="w-4 h-4" />
                <span>Browse Jobs</span>
              </Link>
            </div>
          </div>
        )}

        {/* Favorites Grid */}
        {favorites.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((favorite: Favorite, index: number) => {
              const restaurant = favorite.restaurant;
              if (!restaurant) return null;

              return (
                <div key={`favorite-${favorite._id}-${index}`} className="card hover:shadow-lg transition-shadow duration-300 group">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {/* Company Logo/Initials */}
                                                            {restaurant.logo ? (
                        <img
                          src={restaurant.logo}
                          alt="Restaurant logo"
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                          <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">
                            {restaurant.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                          </span>
                        </div>
                      )}
                      
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                          {restaurant.name}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <Utensils className="w-4 h-4" />
                          <span>{restaurant.cuisine_type || 'Restaurant'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Remove Favorite Button */}
                    <button
                      onClick={() => handleRemoveFavorite(favorite._id)}
                      disabled={removeFavoriteMutation.isPending}
                      className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                      aria-label="Remove from favorites"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                    {restaurant.description}
                  </p>

                  {/* Location and Rating */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-4 h-4">📍</span>
                      <span>{restaurant.address?.city}, {restaurant.address?.state}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-4 h-4">⭐</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {restaurant.rating} ({restaurant.review_count} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="w-3 h-3">🕒</span>
                      <span>{formatRelativeTime(restaurant.created_at)}</span>
                    </div>

                    <Link
                      to={`/restaurants/${restaurant._id}`}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium transition-colors duration-200"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;

