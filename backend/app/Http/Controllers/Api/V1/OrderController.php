<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Restaurant;
use App\Models\MenuItem;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    /**
     * Get all orders for a customer
     */
    public function myOrders(Request $request): JsonResponse
    {
        $user = $request->user();
        
        if (!$user->isCustomer()) {
            return response()->json([
                'success' => false,
                'message' => 'Only customers can view their orders'
            ], 403);
        }

        $query = Order::with(['restaurant', 'orderItems.menuItem'])
            ->where('customer_id', $user->_id);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by restaurant
        if ($request->has('restaurant_id')) {
            $query->where('restaurant_id', $request->restaurant_id);
        }

        // Sort by
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        
        $allowedSortFields = ['created_at', 'total', 'status'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $orders = $query->paginate($request->get('per_page', 10));

        return response()->json([
            'success' => true,
            'data' => $orders->items(),
            'pagination' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'per_page' => $orders->perPage(),
                'total' => $orders->total(),
            ]
        ]);
    }

    /**
     * Get restaurant orders (for staff/owners)
     */
    public function restaurantOrders(Request $request, string $restaurantId): JsonResponse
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
                'message' => 'Only restaurant staff and owners can view restaurant orders'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $restaurantId) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view orders for your assigned restaurant'
            ], 403);
        }

        if ($user->isOwner() && $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view orders for your own restaurants'
            ], 403);
        }

        $query = Order::with(['customer', 'orderItems.menuItem'])
            ->where('restaurant_id', $restaurantId);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by date range
        if ($request->has('date_from')) {
            $query->where('created_at', '>=', $request->date_from);
        }

        if ($request->has('date_to')) {
            $query->where('created_at', '<=', $request->date_to);
        }

        // Sort by
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        
        $allowedSortFields = ['created_at', 'total', 'status'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $orders = $query->paginate($request->get('per_page', 20));

        return response()->json([
            'success' => true,
            'data' => $orders->items(),
            'pagination' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'per_page' => $orders->perPage(),
                'total' => $orders->total(),
            ]
        ]);
    }

    /**
     * Get a specific order
     */
    public function show(string $orderId): JsonResponse
    {
        $user = Auth::user();
        $order = Order::with(['restaurant', 'customer', 'orderItems.menuItem'])
            ->find($orderId);

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        // Check if user can view this order
        if ($user->isCustomer() && $order->customer_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view your own orders'
            ], 403);
        }

        if (($user->isStaff() || $user->isOwner()) && $order->restaurant_id !== $user->restaurant_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view orders for your restaurant'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $order
        ]);
    }

    /**
     * Create a new order (for customers)
     */
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();
        
        if (!$user->isCustomer()) {
            return response()->json([
                'success' => false,
                'message' => 'Only customers can place orders'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'restaurant_id' => 'required|string|exists:restaurants,_id',
            'order_type' => 'required|in:dine_in,takeaway,delivery',
            'items' => 'required|array|min:1',
            'items.*.menu_item_id' => 'required|string|exists:menu_items,_id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.customizations' => 'nullable|array',
            'special_instructions' => 'nullable|string|max:500',
            'delivery_address' => 'nullable|array',
            'delivery_address.street' => 'nullable|string',
            'delivery_address.city' => 'nullable|string',
            'delivery_address.state' => 'nullable|string',
            'delivery_address.zip' => 'nullable|string',
        ]);

        \Log::info('Validation completed', [
            'fails' => $validator->fails(),
            'errors' => $validator->errors()->toArray()
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $restaurant = Restaurant::find($request->restaurant_id);
        
        \Log::info('Order creation attempt', [
            'restaurant_id' => $request->restaurant_id,
            'restaurant_found' => $restaurant ? 'yes' : 'no',
            'settings' => $restaurant ? $restaurant->settings : null
        ]);
        
        if (!$restaurant->settings['accepts_orders']) {
            return response()->json([
                'success' => false,
                'message' => 'This restaurant is not accepting orders at the moment'
            ], 400);
        }

        try {
            \Log::info('Starting order creation');
            
            // Create the order with minimal required data
            $order = new Order([
                'restaurant_id' => $request->restaurant_id,
                'customer_id' => $user->_id,
                'order_type' => $request->order_type,
                'status' => 'pending',
                'items' => [], // Empty array for now
                'total_amount' => 0,
                'tax' => 0,
                'delivery_fee' => 0,
            ]);

            \Log::info('Order object created, attempting to save');
            try {
                $order->save();
                \Log::info('Order saved successfully', ['order_id' => $order->_id]);
            } catch (\Exception $e) {
                \Log::error('Order save failed', [
                    'error' => $e->getMessage(),
                    'trace' => $e->getTraceAsString()
                ]);
                throw $e;
            }

            $subtotal = 0;

            // Add order items
            foreach ($request->items as $item) {
                $menuItem = MenuItem::find($item['menu_item_id']);
                
                if (!$menuItem || $menuItem->restaurant_id !== $request->restaurant_id) {
                    throw new \Exception('Invalid menu item');
                }

                if (!$menuItem->is_available) {
                    throw new \Exception("Menu item '{$menuItem->name}' is not available");
                }

                $itemTotal = $menuItem->price * $item['quantity'];
                $subtotal += $itemTotal;

                $orderItem = new OrderItem([
                    'order_id' => $order->_id,
                    'menu_item_id' => $item['menu_item_id'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $menuItem->price,
                    'total_price' => $itemTotal,
                    'customizations' => $item['customizations'] ?? [],
                ]);

                $orderItem->save();
            }

            // Calculate totals
            $tax = $subtotal * 0.08; // 8% tax
            $deliveryFee = $request->order_type === 'delivery' ? 5.00 : 0;
            $totalAmount = $subtotal + $tax + $deliveryFee;

            $order->update([
                'tax' => $tax,
                'delivery_fee' => $deliveryFee,
                'total_amount' => $totalAmount,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Order placed successfully',
                'data' => $order->load(['restaurant', 'orderItems.menuItem'])
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to place order: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update order status (for restaurant staff/owners)
     */
    public function updateStatus(Request $request, string $orderId): JsonResponse
    {
        $user = Auth::user();
        $order = Order::find($orderId);

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can update order status'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $order->restaurant_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only update orders for your assigned restaurant'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'required|in:pending,confirmed,preparing,ready,delivered,cancelled',
            'notes' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $oldStatus = $order->status;
        $order->update([
            'status' => $request->status,
            'notes' => $request->notes,
        ]);

        // Send automatic message to customer when status changes
        if ($oldStatus !== $request->status) {
            $this->sendOrderStatusMessage($order, $request->status, $request->notes);
        }

        return response()->json([
            'success' => true,
            'message' => 'Order status updated successfully',
            'data' => $order->load(['restaurant', 'customer', 'orderItems.menuItem'])
        ]);
    }

    /**
     * Send automatic order status message to customer
     */
    private function sendOrderStatusMessage(Order $order, string $status, ?string $notes = null): void
    {
        try {
            $restaurant = Restaurant::find($order->restaurant_id);
            $senderId = $restaurant ? $restaurant->owner_id : null;

            // If no restaurant owner, use a system user or admin
            if (!$senderId) {
                $adminUser = \App\Models\User::where('role', 'admin')->first();
                $senderId = $adminUser ? $adminUser->_id : null;
            }

            if (!$senderId) {
                Log::warning('No sender found for order status message', ['order_id' => $order->_id]);
                return;
            }

            // Create status-specific message content
            $statusMessages = [
                'confirmed' => 'Your order has been confirmed and is being prepared! 🍽️',
                'preparing' => 'Your order is now being prepared in our kitchen. It will be ready soon! 👨‍🍳',
                'ready' => 'Your order is ready for pickup/delivery! Please come and get it. 🚀',
                'delivered' => 'Your order has been delivered. Enjoy your meal! 😋',
                'cancelled' => 'Your order has been cancelled. Please contact us if you have any questions. 📞'
            ];

            $defaultMessage = $statusMessages[$status] ?? 'Your order status has been updated.';
            
            // Add custom notes if provided
            if ($notes) {
                $defaultMessage .= "\n\nNote: " . $notes;
            }

            // Create message
            Message::create([
                'sender_id' => $senderId,
                'receiver_id' => $order->customer_id,
                'order_id' => $order->_id,
                'content' => $defaultMessage,
                'type' => 'order',
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now()
            ]);

            Log::info('Order status message sent automatically', [
                'order_id' => $order->_id,
                'customer_id' => $order->customer_id,
                'status' => $status,
                'sender_id' => $senderId
            ]);

        } catch (\Exception $e) {
            Log::error('Failed to send automatic order status message: ' . $e->getMessage(), [
                'order_id' => $order->_id,
                'status' => $status
            ]);
        }
    }

    /**
     * Cancel an order (for customers)
     */
    public function cancel(string $orderId): JsonResponse
    {
        $user = Auth::user();
        $order = Order::find($orderId);

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        if (!$user->isCustomer() || $order->customer_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only cancel your own orders'
            ], 403);
        }

        if (!in_array($order->status, ['pending', 'confirmed'])) {
            return response()->json([
                'success' => false,
                'message' => 'Order cannot be cancelled at this stage'
            ], 400);
        }

        $order->update(['status' => 'cancelled']);

        return response()->json([
            'success' => true,
            'message' => 'Order cancelled successfully',
            'data' => $order
        ]);
    }

    /**
     * Get order statistics for a restaurant
     */
    public function stats(string $restaurantId): JsonResponse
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
                'message' => 'Only restaurant staff and owners can view order statistics'
            ], 403);
        }

        // Get order statistics
        $stats = [
            'total_orders' => Order::where('restaurant_id', $restaurantId)->count(),
            'pending_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'pending')->count(),
            'confirmed_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'confirmed')->count(),
            'preparing_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'preparing')->count(),
            'ready_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'ready')->count(),
            'delivered_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'delivered')->count(),
            'cancelled_orders' => Order::where('restaurant_id', $restaurantId)->where('status', 'cancelled')->count(),
            'total_revenue' => Order::where('restaurant_id', $restaurantId)->where('status', '!=', 'cancelled')->sum('total'),
            'average_order_value' => Order::where('restaurant_id', $restaurantId)->where('status', '!=', 'cancelled')->avg('total'),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }
}

