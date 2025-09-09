<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class RestaurantController extends Controller
{
    /**
     * Get all restaurants with optional filtering
     */
    public function index(Request $request): JsonResponse
    {
        $query = Restaurant::with(['owner', 'reviews']);

        // Apply filters
        if ($request->has('cuisine_type')) {
            $query->where('cuisine_type', $request->cuisine_type);
        }

        if ($request->has('city')) {
            $query->where('address.city', 'like', '%' . $request->city . '%');
        }

        if ($request->has('rating')) {
            $query->where('rating', '>=', $request->rating);
        }

        if ($request->has('accepts_orders')) {
            $query->where('settings.accepts_orders', $request->boolean('accepts_orders'));
        }

        if ($request->has('accepts_reservations')) {
            $query->where('settings.accepts_reservations', $request->boolean('accepts_reservations'));
        }

        // Search functionality
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', '%' . $search . '%')
                  ->orWhere('description', 'like', '%' . $search . '%')
                  ->orWhere('cuisine_type', 'like', '%' . $search . '%');
            });
        }

        // Sort by
        $sortBy = $request->get('sort_by', 'rating');
        $sortOrder = $request->get('sort_order', 'desc');
        
        $allowedSortFields = ['name', 'rating', 'review_count', 'created_at'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $restaurants = $query->paginate($request->get('per_page', 12));

        return response()->json([
            'success' => true,
            'data' => $restaurants->items(),
            'pagination' => [
                'current_page' => $restaurants->currentPage(),
                'last_page' => $restaurants->lastPage(),
                'per_page' => $restaurants->perPage(),
                'total' => $restaurants->total(),
            ]
        ]);
    }

    /**
     * Get a specific restaurant with details
     */
    public function show(string $id): JsonResponse
    {
        $restaurant = Restaurant::with([
            'owner',
            'staff',
            'menuCategories.menuItems',
            'reviews.customer',
            'tables'
        ])->find($id);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $restaurant
        ]);
    }

    /**
     * Create a new restaurant (for restaurant owners)
     */
    public function store(Request $request): JsonResponse
    {
        $user = Auth::user();
        
        if (!$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant owners can create restaurants'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'cuisine_type' => 'required|string|max:100',
            'address.street' => 'required|string|max:255',
            'address.city' => 'required|string|max:100',
            'address.state' => 'required|string|max:100',
            'address.zip' => 'required|string|max:20',
            'contact.phone' => 'required|string|max:20',
            'contact.email' => 'required|email|max:255',
            'contact.website' => 'nullable|url|max:255',
            'hours.monday.open' => 'required|string',
            'hours.monday.close' => 'required|string',
            'hours.tuesday.open' => 'required|string',
            'hours.tuesday.close' => 'required|string',
            'hours.wednesday.open' => 'required|string',
            'hours.wednesday.close' => 'required|string',
            'hours.thursday.open' => 'required|string',
            'hours.thursday.close' => 'required|string',
            'hours.friday.open' => 'required|string',
            'hours.friday.close' => 'required|string',
            'hours.saturday.open' => 'required|string',
            'hours.saturday.close' => 'required|string',
            'hours.sunday.open' => 'required|string',
            'hours.sunday.close' => 'required|string',
            'settings.accepts_reservations' => 'boolean',
            'settings.accepts_orders' => 'boolean',
            'settings.delivery_available' => 'boolean',
            'settings.pickup_available' => 'boolean',
            'settings.max_party_size' => 'integer|min:1|max:50',
            'logo' => 'nullable|string',
            'banner_image' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $restaurant = new Restaurant($request->all());
        $restaurant->owner_id = $user->_id;
        $restaurant->rating = 0;
        $restaurant->review_count = 0;
        $restaurant->save();

        return response()->json([
            'success' => true,
            'message' => 'Restaurant created successfully',
            'data' => $restaurant->load('owner')
        ], 201);
    }

    /**
     * Update restaurant details (for restaurant owners)
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $user = Auth::user();
        $restaurant = Restaurant::find($id);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$user->isOwner() || $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only update your own restaurants'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string|max:1000',
            'cuisine_type' => 'sometimes|required|string|max:100',
            'address.street' => 'sometimes|required|string|max:255',
            'address.city' => 'sometimes|required|string|max:100',
            'address.state' => 'sometimes|required|string|max:100',
            'address.zip' => 'sometimes|required|string|max:20',
            'contact.phone' => 'sometimes|required|string|max:20',
            'contact.email' => 'sometimes|required|email|max:255',
            'contact.website' => 'nullable|url|max:255',
            'hours' => 'sometimes|array',
            'settings' => 'sometimes|array',
            'logo' => 'nullable|string',
            'banner_image' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $restaurant->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Restaurant updated successfully',
            'data' => $restaurant->load('owner')
        ]);
    }

    /**
     * Delete restaurant (for restaurant owners)
     */
    public function destroy(string $id): JsonResponse
    {
        $user = Auth::user();
        $restaurant = Restaurant::find($id);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$user->isOwner() || $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only delete your own restaurants'
            ], 403);
        }

        $restaurant->delete();

        return response()->json([
            'success' => true,
            'message' => 'Restaurant deleted successfully'
        ]);
    }

    /**
     * Get restaurants owned by the authenticated user
     */
    public function myRestaurants(): JsonResponse
    {
        $user = Auth::user();
        
        if (!$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant owners can access this endpoint'
            ], 403);
        }

        $restaurants = Restaurant::with(['reviews', 'menuCategories'])
            ->where('owner_id', $user->_id)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $restaurants
        ]);
    }

    /**
     * Get restaurant statistics
     */
    public function stats(string $id): JsonResponse
    {
        $user = Auth::user();
        $restaurant = Restaurant::find($id);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$user->isOwner() || $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view stats for your own restaurants'
            ], 403);
        }

        // Get basic stats
        $stats = [
            'total_orders' => $restaurant->orders()->count(),
            'total_reservations' => $restaurant->reservations()->count(),
            'total_reviews' => $restaurant->reviews()->count(),
            'average_rating' => $restaurant->reviews()->avg('rating') ?? 0,
            'total_menu_items' => $restaurant->menuItems()->count(),
            'total_tables' => $restaurant->tables()->count(),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }

    /**
     * Search restaurants
     */
    public function search(Request $request): JsonResponse
    {
        $query = $request->get('q', '');
        
        if (empty($query)) {
            return response()->json([
                'success' => false,
                'message' => 'Search query is required'
            ], 400);
        }

        $restaurants = Restaurant::with(['owner', 'reviews'])
            ->where('name', 'like', '%' . $query . '%')
            ->orWhere('description', 'like', '%' . $query . '%')
            ->orWhere('cuisine_type', 'like', '%' . $query . '%')
            ->orWhere('address.city', 'like', '%' . $query . '%')
            ->paginate(12);

        return response()->json([
            'success' => true,
            'data' => $restaurants->items(),
            'pagination' => [
                'current_page' => $restaurants->currentPage(),
                'last_page' => $restaurants->lastPage(),
                'per_page' => $restaurants->perPage(),
                'total' => $restaurants->total(),
            ]
        ]);
    }
}

