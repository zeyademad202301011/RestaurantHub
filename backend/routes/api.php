<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\RestaurantController;
use App\Http\Controllers\Api\V1\MenuController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\ReservationController;
use App\Http\Controllers\Api\V1\FavoriteController;
use App\Http\Controllers\Api\V1\MessageController;
use App\Http\Controllers\Api\V1\FileController;
use App\Http\Controllers\Api\V1\ProfileController;
use App\Http\Controllers\Api\V1\AdminController;

    // Test route
    Route::get('/test', function () {
        return response()->json(['message' => 'API is working!']);
    });

    // Simple test route at root level
    Route::get('/debug-test', function () {
        return response()->json(['message' => 'Debug test route working!']);
    });

// V1 API routes
Route::prefix('v1')->group(function () {
    // Test route
    Route::get('/test', function () {
        return response()->json(['message' => 'V1 prefix is working!']);
    });
    
    // Simple test route for properties
    Route::get('/properties-test', function () {
        return response()->json(['message' => 'Properties route is accessible!']);
    });
    
    // Simple static test route
    Route::get('/simple-test', function () {
        return response()->json(['message' => 'Simple test route working!']);
    });
    
    // Public routes
    Route::get('/restaurants', [RestaurantController::class, 'index']);
    Route::get('/restaurants/search', [RestaurantController::class, 'search']);
    Route::get('/restaurants/{id}', [RestaurantController::class, 'show']);
    Route::get('/restaurants/{restaurantId}/menu/categories', [MenuController::class, 'getCategories']);
    Route::get('/restaurants/{restaurantId}/menu/items', [MenuController::class, 'getMenuItems']);
    Route::get('/restaurants/{restaurantId}/menu/items/{itemId}', [MenuController::class, 'getMenuItem']);
    Route::get('/restaurants/{restaurantId}/tables/available', [ReservationController::class, 'getAvailableTables']);
    
    // Auth routes
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::get('/auth/debug-token', [AuthController::class, 'debugToken']);
    
    // Public profile route
    Route::get('/profile/{id}', [ProfileController::class, 'showPublic']);
    
    // Protected routes
    Route::middleware('auth.mongodb')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        
        // Test endpoint
        Route::get('/test-auth', function (Request $request) {
            $user = $request->user();
            return response()->json([
                'success' => true,
                'user' => $user ? [
                    'id' => $user->_id,
                    'name' => $user->name,
                    'role' => $user->role
                ] : null
            ]);
        });
        
        // Favorites (All authenticated users)
        Route::get('/favorites', [FavoriteController::class, 'index']);
        Route::post('/favorites', [FavoriteController::class, 'store']);
        Route::delete('/favorites/{id}', [FavoriteController::class, 'destroy']);
        
        // Messages (All authenticated users)
        Route::get('/messages', [MessageController::class, 'getUserMessages']);
        Route::get('/messages/unread-count', [MessageController::class, 'getUnreadCount']);
        Route::patch('/messages/{messageId}/read', [MessageController::class, 'markAsRead']);
        Route::patch('/messages/mark-all-read', [MessageController::class, 'markAllAsRead']);
        Route::get('/orders/{orderId}/messages', [MessageController::class, 'getOrderMessages']);
        
        // Profile routes (All authenticated users)
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        Route::post('/profile/photo', [ProfileController::class, 'uploadPhoto']);
        
        // Restaurant management (Owner/Staff only)
        Route::middleware('owner')->group(function () {
            Route::post('/restaurants', [RestaurantController::class, 'store']);
            Route::put('/restaurants/{id}', [RestaurantController::class, 'update']);
            Route::delete('/restaurants/{id}', [RestaurantController::class, 'destroy']);
            Route::get('/restaurants/my', [RestaurantController::class, 'myRestaurants']);
            Route::get('/restaurants/{id}/stats', [RestaurantController::class, 'stats']);
        });
        
        // Menu management (Owner/Staff only)
        Route::middleware('staff')->group(function () {
            Route::post('/restaurants/{restaurantId}/menu/categories', [MenuController::class, 'createCategory']);
            Route::put('/restaurants/{restaurantId}/menu/categories/{categoryId}', [MenuController::class, 'updateCategory']);
            Route::delete('/restaurants/{restaurantId}/menu/categories/{categoryId}', [MenuController::class, 'deleteCategory']);
            Route::post('/restaurants/{restaurantId}/menu/items', [MenuController::class, 'createMenuItem']);
            Route::put('/restaurants/{restaurantId}/menu/items/{itemId}', [MenuController::class, 'updateMenuItem']);
            Route::delete('/restaurants/{restaurantId}/menu/items/{itemId}', [MenuController::class, 'deleteMenuItem']);
            Route::patch('/restaurants/{restaurantId}/menu/items/{itemId}/availability', [MenuController::class, 'toggleAvailability']);
        });
        
        // Order management (Customer only)
        Route::middleware('customer')->group(function () {
            Route::get('/orders', [OrderController::class, 'myOrders']);
            Route::post('/orders', [OrderController::class, 'store']);
            Route::get('/orders/{id}', [OrderController::class, 'show']);
            Route::patch('/orders/{id}/cancel', [OrderController::class, 'cancel']);
        });
        
        // Restaurant order management (Staff/Owner only)
        Route::middleware('staff')->group(function () {
            Route::get('/restaurants/{restaurantId}/orders', [OrderController::class, 'restaurantOrders']);
            Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus']);
            Route::get('/restaurants/{restaurantId}/orders/stats', [OrderController::class, 'stats']);
            Route::post('/orders/{id}/send-message', [MessageController::class, 'sendOrderCompletionMessage']);
        });
        
        // Reservation management (Customer only)
        Route::middleware('customer')->group(function () {
            Route::get('/reservations', [ReservationController::class, 'myReservations']);
            Route::post('/reservations', [ReservationController::class, 'store']);
            Route::get('/reservations/{id}', [ReservationController::class, 'show']);
            Route::patch('/reservations/{id}/cancel', [ReservationController::class, 'cancel']);
        });
        
        // Restaurant reservation management (Staff/Owner only)
        Route::middleware('staff')->group(function () {
            Route::get('/restaurants/{restaurantId}/reservations', [ReservationController::class, 'restaurantReservations']);
            Route::patch('/reservations/{id}/status', [ReservationController::class, 'updateStatus']);
            Route::get('/restaurants/{restaurantId}/reservations/stats', [ReservationController::class, 'stats']);
        });
        
        // Admin routes (only for admin users)
        Route::middleware('admin')->group(function () {
            Route::get('/admin/test', [AdminController::class, 'test']);
            Route::get('/admin/users', [AdminController::class, 'getUsers']);
            Route::get('/admin/restaurants', [AdminController::class, 'getRestaurants']);
            Route::get('/admin/orders', [AdminController::class, 'getOrders']);
            Route::get('/admin/reservations', [AdminController::class, 'getReservations']);
            Route::get('/admin/messages', [AdminController::class, 'getMessages']);
            Route::get('/admin/favorites', [AdminController::class, 'getFavorites']);
            Route::get('/admin/stats', [AdminController::class, 'getStats']);
            Route::delete('/admin/users/{id}', [AdminController::class, 'deleteUser']);
            Route::delete('/admin/restaurants/{id}', [AdminController::class, 'deleteRestaurant']);
            Route::delete('/admin/orders/{id}', [AdminController::class, 'deleteOrder']);
            Route::delete('/admin/reservations/{id}', [AdminController::class, 'deleteReservation']);
            Route::delete('/admin/messages/{id}', [AdminController::class, 'deleteMessage']);
            Route::delete('/admin/favorites/{id}', [AdminController::class, 'deleteFavorite']);
            Route::get('/admin/users/{id}', [AdminController::class, 'getUser']);
            Route::put('/admin/users/{id}', [AdminController::class, 'updateUser']);
            Route::get('/admin/restaurants/{id}', [AdminController::class, 'getRestaurant']);
            Route::put('/admin/restaurants/{id}', [AdminController::class, 'updateRestaurant']);
            Route::get('/admin/orders/{id}', [AdminController::class, 'getOrder']);
            Route::put('/admin/orders/{id}', [AdminController::class, 'updateOrder']);
            Route::get('/admin/reservations/{id}', [AdminController::class, 'getReservation']);
            Route::put('/admin/reservations/{id}', [AdminController::class, 'updateReservation']);
        });
        
        // File uploads (All authenticated users)
        Route::post('/files/batch', [FileController::class, 'batchUpload']);
    });
});
