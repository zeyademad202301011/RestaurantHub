<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use App\Models\Restaurant;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class MenuController extends Controller
{
    /**
     * Get menu categories for a restaurant
     */
    public function getCategories(string $restaurantId): JsonResponse
    {
        $restaurant = Restaurant::find($restaurantId);
        
        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        $categories = MenuCategory::with(['menuItems' => function ($query) {
            $query->where('is_available', true);
        }])
        ->where('restaurant_id', $restaurantId)
        ->where('is_active', true)
        ->orderBy('sort_order')
        ->get();

        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
    }

    /**
     * Get menu items for a restaurant (with optional category filter)
     */
    public function getMenuItems(Request $request, string $restaurantId): JsonResponse
    {
        $restaurant = Restaurant::find($restaurantId);
        
        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        $query = MenuItem::with(['category'])
            ->where('restaurant_id', $restaurantId)
            ->where('is_available', true);

        // Filter by category
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by availability
        if ($request->has('available')) {
            $query->where('is_available', $request->boolean('available'));
        }

        // Search functionality
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', '%' . $search . '%')
                  ->orWhere('description', 'like', '%' . $search . '%');
            });
        }

        // Sort by
        $sortBy = $request->get('sort_by', 'name');
        $sortOrder = $request->get('sort_order', 'asc');
        
        $allowedSortFields = ['name', 'price', 'created_at'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $menuItems = $query->paginate($request->get('per_page', 20));

        return response()->json([
            'success' => true,
            'data' => $menuItems->items(),
            'pagination' => [
                'current_page' => $menuItems->currentPage(),
                'last_page' => $menuItems->lastPage(),
                'per_page' => $menuItems->perPage(),
                'total' => $menuItems->total(),
            ]
        ]);
    }

    /**
     * Get a specific menu item
     */
    public function getMenuItem(string $restaurantId, string $itemId): JsonResponse
    {
        $menuItem = MenuItem::with(['category', 'restaurant'])
            ->where('restaurant_id', $restaurantId)
            ->where('_id', $itemId)
            ->first();

        if (!$menuItem) {
            return response()->json([
                'success' => false,
                'message' => 'Menu item not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $menuItem
        ]);
    }

    /**
     * Create a new menu category (for restaurant staff/owners)
     */
    public function createCategory(Request $request, string $restaurantId): JsonResponse
    {
        $user = Auth::user();
        $restaurant = Restaurant::find($restaurantId);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can create menu categories'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $restaurantId) {
            return response()->json([
                'success' => false,
                'message' => 'You can only create categories for your assigned restaurant'
            ], 403);
        }

        if ($user->isOwner() && $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only create categories for your own restaurants'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $category = new MenuCategory($request->all());
        $category->restaurant_id = $restaurantId;
        $category->save();

        return response()->json([
            'success' => true,
            'message' => 'Menu category created successfully',
            'data' => $category
        ], 201);
    }

    /**
     * Create a new menu item (for restaurant staff/owners)
     */
    public function createMenuItem(Request $request, string $restaurantId): JsonResponse
    {
        $user = Auth::user();
        $restaurant = Restaurant::find($restaurantId);

        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can create menu items'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $restaurantId) {
            return response()->json([
                'success' => false,
                'message' => 'You can only create items for your assigned restaurant'
            ], 403);
        }

        if ($user->isOwner() && $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only create items for your own restaurants'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|string|exists:menu_categories,_id',
            'image' => 'nullable|string',
            'is_vegetarian' => 'boolean',
            'is_vegan' => 'boolean',
            'is_gluten_free' => 'boolean',
            'is_spicy' => 'boolean',
            'calories' => 'nullable|integer|min:0',
            'preparation_time' => 'nullable|integer|min:0',
            'is_available' => 'boolean',
            'is_active' => 'boolean',
            'customization_options' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $menuItem = new MenuItem($request->all());
        $menuItem->restaurant_id = $restaurantId;
        $menuItem->save();

        return response()->json([
            'success' => true,
            'message' => 'Menu item created successfully',
            'data' => $menuItem->load('category')
        ], 201);
    }

    /**
     * Update a menu category
     */
    public function updateCategory(Request $request, string $restaurantId, string $categoryId): JsonResponse
    {
        $user = Auth::user();
        $category = MenuCategory::where('restaurant_id', $restaurantId)
            ->where('_id', $categoryId)
            ->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Menu category not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can update menu categories'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string|max:500',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $category->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Menu category updated successfully',
            'data' => $category
        ]);
    }

    /**
     * Update a menu item
     */
    public function updateMenuItem(Request $request, string $restaurantId, string $itemId): JsonResponse
    {
        $user = Auth::user();
        $menuItem = MenuItem::where('restaurant_id', $restaurantId)
            ->where('_id', $itemId)
            ->first();

        if (!$menuItem) {
            return response()->json([
                'success' => false,
                'message' => 'Menu item not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can update menu items'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'price' => 'sometimes|required|numeric|min:0',
            'category_id' => 'sometimes|required|string|exists:menu_categories,_id',
            'image' => 'nullable|string',
            'is_vegetarian' => 'boolean',
            'is_vegan' => 'boolean',
            'is_gluten_free' => 'boolean',
            'is_spicy' => 'boolean',
            'calories' => 'nullable|integer|min:0',
            'preparation_time' => 'nullable|integer|min:0',
            'is_available' => 'boolean',
            'is_active' => 'boolean',
            'customization_options' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $menuItem->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Menu item updated successfully',
            'data' => $menuItem->load('category')
        ]);
    }

    /**
     * Delete a menu category
     */
    public function deleteCategory(string $restaurantId, string $categoryId): JsonResponse
    {
        $user = Auth::user();
        $category = MenuCategory::where('restaurant_id', $restaurantId)
            ->where('_id', $categoryId)
            ->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Menu category not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can delete menu categories'
            ], 403);
        }

        // Check if category has menu items
        if ($category->menuItems()->count() > 0) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot delete category with existing menu items'
            ], 400);
        }

        $category->delete();

        return response()->json([
            'success' => true,
            'message' => 'Menu category deleted successfully'
        ]);
    }

    /**
     * Delete a menu item
     */
    public function deleteMenuItem(string $restaurantId, string $itemId): JsonResponse
    {
        $user = Auth::user();
        $menuItem = MenuItem::where('restaurant_id', $restaurantId)
            ->where('_id', $itemId)
            ->first();

        if (!$menuItem) {
            return response()->json([
                'success' => false,
                'message' => 'Menu item not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can delete menu items'
            ], 403);
        }

        $menuItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Menu item deleted successfully'
        ]);
    }

    /**
     * Toggle menu item availability
     */
    public function toggleAvailability(string $restaurantId, string $itemId): JsonResponse
    {
        $user = Auth::user();
        $menuItem = MenuItem::where('restaurant_id', $restaurantId)
            ->where('_id', $itemId)
            ->first();

        if (!$menuItem) {
            return response()->json([
                'success' => false,
                'message' => 'Menu item not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can update menu items'
            ], 403);
        }

        $menuItem->is_available = !$menuItem->is_available;
        $menuItem->save();

        return response()->json([
            'success' => true,
            'message' => 'Menu item availability updated successfully',
            'data' => [
                'is_available' => $menuItem->is_available
            ]
        ]);
    }
}

