<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Restaurant;
use App\Models\Favorite;
use App\Models\Message;
use App\Models\Order;
use App\Models\Reservation;

class AdminController extends Controller
{
    /**
     * Test endpoint to check if admin controller is working
     */
    public function test()
    {
        return response()->json([
            'message' => 'Admin controller is working',
            'timestamp' => now()
        ]);
    }

    /**
     * Get all users for admin dashboard
     */
    public function getUsers()
    {
        try {
            \Log::info('Admin getUsers called');
            $users = User::all();
            \Log::info('Users retrieved: ' . $users->count());
            
            // Convert to array and handle potential serialization issues
            $usersArray = $users->map(function ($user) {
                $userData = $user->toArray();
                // Ensure _id is properly handled
                if (isset($userData['_id'])) {
                    $userData['_id'] = (string) $userData['_id'];
                }
                return $userData;
            })->toArray();
            
            return response()->json([
                'data' => $usersArray,
                'message' => 'Users retrieved successfully'
            ]);
        } catch (\Exception $e) {
            \Log::error('Error in getUsers: ' . $e->getMessage());
            \Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Failed to retrieve users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all restaurants for admin dashboard
     */
    public function getRestaurants()
    {
        try {
            \Log::info('Admin getRestaurants called');
            $restaurants = Restaurant::all();
            \Log::info('Restaurants retrieved: ' . $restaurants->count());
            
            // Convert to array and handle potential serialization issues
            $restaurantsArray = $restaurants->map(function ($restaurant) {
                $restaurantData = $restaurant->toArray();
                // Ensure _id is properly handled
                if (isset($restaurantData['_id'])) {
                    $restaurantData['_id'] = (string) $restaurantData['_id'];
                }
                return $restaurantData;
            })->toArray();
            
            return response()->json([
                'data' => $restaurantsArray,
                'message' => 'Restaurants retrieved successfully'
            ]);
        } catch (\Exception $e) {
            \Log::error('Error in getRestaurants: ' . $e->getMessage());
            \Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Failed to retrieve restaurants',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all messages for admin dashboard
     */
    public function getMessages()
    {
        try {
            $messages = Message::all();
            
            // Convert to array and handle potential serialization issues
            $messagesArray = $messages->map(function ($message) {
                $messageData = $message->toArray();
                // Ensure _id is properly handled
                if (isset($messageData['_id'])) {
                    $messageData['_id'] = (string) $messageData['_id'];
                }
                return $messageData;
            })->toArray();
            
            return response()->json([
                'data' => $messagesArray,
                'message' => 'Messages retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve messages',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all favorites for admin dashboard
     */
    public function getFavorites()
    {
        try {
            $favorites = Favorite::all();
            
            // Convert to array and handle potential serialization issues
            $favoritesArray = $favorites->map(function ($favorite) {
                $favoriteData = $favorite->toArray();
                // Ensure _id is properly handled
                if (isset($favoriteData['_id'])) {
                    $favoriteData['_id'] = (string) $favoriteData['_id'];
                }
                return $favoriteData;
            })->toArray();
            
            return response()->json([
                'data' => $favoritesArray,
                'message' => 'Favorites retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get dashboard statistics
     */
    public function getStats()
    {
        try {
            $stats = [
                'total_users' => User::count(),
                'total_restaurants' => Restaurant::count(),
                'total_messages' => Message::count(),
                'total_favorites' => Favorite::count(),
                'total_orders' => Order::count(),
                'total_reservations' => Reservation::count(),
                'customers' => User::where('role', 'customer')->count(),
                'staff' => User::where('role', 'staff')->count(),
                'owners' => User::where('role', 'owner')->count(),
                'admins' => User::where('role', 'admin')->count(),
            ];
            
            return response()->json([
                'data' => $stats,
                'message' => 'Statistics retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve statistics',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a user
     */
    public function deleteUser($id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'message' => 'User not found'
                ], 404);
            }

            // Don't allow admin to delete themselves
            if ($user->_id === request()->user()->_id) {
                return response()->json([
                    'message' => 'Cannot delete your own account'
                ], 400);
            }

            $user->delete();

            return response()->json([
                'message' => 'User deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a restaurant
     */
    public function deleteRestaurant($id)
    {
        try {
            $restaurant = Restaurant::find($id);
            if (!$restaurant) {
                return response()->json([
                    'message' => 'Restaurant not found'
                ], 404);
            }

            $restaurant->delete();

            return response()->json([
                'message' => 'Restaurant deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete restaurant',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a message
     */
    public function deleteMessage($id)
    {
        try {
            $message = Message::find($id);
            if (!$message) {
                return response()->json([
                    'message' => 'Message not found'
                ], 404);
            }

            $message->delete();

            return response()->json([
                'message' => 'Message deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete message',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a favorite
     */
    public function deleteFavorite($id)
    {
        try {
            $favorite = Favorite::find($id);
            if (!$favorite) {
                return response()->json([
                    'message' => 'Favorite not found'
                ], 404);
            }

            $favorite->delete();

            return response()->json([
                'message' => 'Favorite deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete favorite',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get a specific user for admin
     */
    public function getUser($id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'message' => 'User not found'
                ], 404);
            }

            return response()->json([
                'data' => $user,
                'message' => 'User retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a user
     */
    public function updateUser(Request $request, $id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'message' => 'User not found'
                ], 404);
            }

            $validator = \Illuminate\Support\Facades\Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:users,email,' . $id . ',_id',
                'title' => 'nullable|string|max:255',
                'phone' => 'nullable|string|max:20',
                'location' => 'nullable|string|max:255',
                'bio' => 'nullable|string|max:1000',
                'linkedin' => 'nullable|url|max:255',
                'github' => 'nullable|url|max:255',
                'website' => 'nullable|url|max:255',
                'role' => 'required|in:customer,staff,owner,admin',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $user->update($request->all());

            return response()->json([
                'data' => $user,
                'message' => 'User updated successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get a specific restaurant for admin
     */
    public function getRestaurant($id)
    {
        try {
            $restaurant = Restaurant::find($id);
            if (!$restaurant) {
                return response()->json([
                    'message' => 'Restaurant not found'
                ], 404);
            }

            return response()->json([
                'data' => $restaurant,
                'message' => 'Restaurant retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve restaurant',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a restaurant
     */
    public function updateRestaurant(Request $request, $id)
    {
        try {
            $restaurant = Restaurant::find($id);
            if (!$restaurant) {
                return response()->json([
                    'message' => 'Restaurant not found'
                ], 404);
            }

            $validator = \Illuminate\Support\Facades\Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'required|string|max:2000',
                'cuisine_type' => 'required|string|max:100',
                'address' => 'required|string|max:500',
                'phone' => 'nullable|string|max:20',
                'email' => 'nullable|email|max:255',
                'website' => 'nullable|url|max:255',
                'hours' => 'nullable|string|max:500',
                'price_range' => 'nullable|string|max:10',
                'delivery_time' => 'nullable|string|max:50',
                'is_active' => 'nullable|boolean',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $restaurant->update($request->all());

            return response()->json([
                'data' => $restaurant,
                'message' => 'Restaurant updated successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update restaurant',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
