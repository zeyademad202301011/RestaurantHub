<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\Order;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;

class MessageController extends Controller
{
    /**
     * Get messages for the authenticated user
     */
    public function getUserMessages(Request $request)
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $messages = Message::where('receiver_id', $user->_id)
                ->with(['sender', 'order'])
                ->orderBy('created_at', 'desc')
                ->paginate(20);

            return response()->json([
                'success' => true,
                'data' => $messages->items(),
                'pagination' => [
                    'current_page' => $messages->currentPage(),
                    'last_page' => $messages->lastPage(),
                    'per_page' => $messages->perPage(),
                    'total' => $messages->total(),
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching user messages: ' . $e->getMessage(), [
                'user_id' => $request->user()?->_id,
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch messages'
            ], 500);
        }
    }

    /**
     * Get unread message count for the authenticated user
     */
    public function getUnreadCount(Request $request)
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            // Handle cases where is_read field might not exist in older messages
            $unreadCount = Message::where('receiver_id', $user->_id)
                ->where(function($query) {
                    $query->where('is_read', false)
                          ->orWhereNull('is_read');
                })
                ->count();

            return response()->json([
                'success' => true,
                'data' => ['unread_count' => $unreadCount]
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching unread count: ' . $e->getMessage(), [
                'user_id' => $request->user()?->_id,
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch unread count'
            ], 500);
        }
    }

    /**
     * Mark message as read
     */
    public function markAsRead(Request $request, $messageId)
    {
        try {
            $user = $request->user();
            
            $message = Message::where('_id', $messageId)
                ->where('receiver_id', $user->_id)
                ->first();

            if (!$message) {
                return response()->json([
                    'success' => false,
                    'message' => 'Message not found'
                ], 404);
            }

            $message->markAsRead();

            return response()->json([
                'success' => true,
                'message' => 'Message marked as read'
            ]);
        } catch (\Exception $e) {
            Log::error('Error marking message as read: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to mark message as read'
            ], 500);
        }
    }

    /**
     * Mark all messages as read
     */
    public function markAllAsRead(Request $request)
    {
        try {
            $user = $request->user();
            
            Message::where('receiver_id', $user->_id)
                ->where('is_read', false)
                ->update(['is_read' => true]);

            return response()->json([
                'success' => true,
                'message' => 'All messages marked as read'
            ]);
        } catch (\Exception $e) {
            Log::error('Error marking all messages as read: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to mark all messages as read'
            ], 500);
        }
    }

    /**
     * Send order completion message (for restaurant staff/owners)
     */
    public function sendOrderCompletionMessage(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'order_id' => 'required|string|exists:orders,_id',
                'message' => 'nullable|string|max:500',
                'status' => 'required|in:confirmed,preparing,ready,delivered,cancelled'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $user = $request->user();
            $order = Order::find($request->order_id);
            
            if (!$order) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order not found'
                ], 404);
            }

            // Check if user has permission to send messages for this order
            $restaurant = Restaurant::find($order->restaurant_id);
            if (!$restaurant || !in_array($user->role, ['owner', 'staff', 'admin'])) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized to send messages for this order'
                ], 403);
            }

            // Update order status
            $order->update(['status' => $request->status]);

            // Create status-specific message content
            $statusMessages = [
                'confirmed' => 'Your order has been confirmed and is being prepared!',
                'preparing' => 'Your order is now being prepared in our kitchen.',
                'ready' => 'Your order is ready for pickup/delivery!',
                'delivered' => 'Your order has been delivered. Enjoy your meal!',
                'cancelled' => 'Your order has been cancelled. Please contact us if you have any questions.'
            ];

            $defaultMessage = $statusMessages[$request->status] ?? 'Your order status has been updated.';
            $messageContent = $request->message ?: $defaultMessage;

            // Create message
            $message = Message::create([
                'sender_id' => $user->_id,
                'receiver_id' => $order->customer_id,
                'order_id' => $order->_id,
                'content' => $messageContent,
                'type' => 'order',
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now()
            ]);

            Log::info('Order completion message sent', [
                'order_id' => $order->_id,
                'customer_id' => $order->customer_id,
                'status' => $request->status,
                'message_id' => $message->_id
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Order status updated and message sent successfully',
                'data' => [
                    'order' => $order,
                    'message' => $message
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error sending order completion message: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to send order completion message'
            ], 500);
        }
    }

    /**
     * Get order messages for a specific order
     */
    public function getOrderMessages(Request $request, $orderId)
    {
        try {
            $user = $request->user();
            
            // Verify user has access to this order
            $order = Order::find($orderId);
            if (!$order || ($order->customer_id !== $user->_id && !in_array($user->role, ['owner', 'staff', 'admin']))) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order not found or access denied'
                ], 404);
            }

            $messages = Message::where('order_id', $orderId)
                ->with(['sender', 'order'])
                ->orderBy('created_at', 'asc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $messages
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching order messages: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch order messages'
            ], 500);
        }
    }
}