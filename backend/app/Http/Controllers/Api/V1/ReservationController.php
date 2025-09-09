<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\Table;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class ReservationController extends Controller
{
    /**
     * Get all reservations for a customer
     */
    public function myReservations(Request $request): JsonResponse
    {
        \Log::info('ReservationController@myReservations: start');
        $user = Auth::user();
        \Log::info('ReservationController@myReservations: user', ['id' => $user?->_id, 'role' => $user?->role]);

        if (!$user || !$user->isCustomer()) {
            return response()->json([
                'success' => false,
                'message' => 'Only customers can view their reservations'
            ], 403);
        }

        try {
            $query = Reservation::with(['restaurant', 'table'])
                ->where('customer_id', $user->_id);

            // Filter by status
            if ($request->has('status')) {
                $query->where('status', $request->status);
            }

            // Filter by date
            if ($request->has('date')) {
                $query->whereDate('reservation_date', $request->date);
            }

            // Filter by restaurant
            if ($request->has('restaurant_id')) {
                $query->where('restaurant_id', $request->restaurant_id);
            }

            // Sort by (default to created_at for safety)
            $sortBy = $request->get('sort_by', 'created_at');
            $sortOrder = $request->get('sort_order', 'asc');
            
            $allowedSortFields = ['reservation_date', 'created_at', 'status'];
            if (in_array($sortBy, $allowedSortFields)) {
                $query->orderBy($sortBy, $sortOrder);
            }

            $reservations = $query->paginate($request->get('per_page', 10));

            return response()->json([
                'success' => true,
                'data' => $reservations->items(),
                'pagination' => [
                    'current_page' => $reservations->currentPage(),
                    'last_page' => $reservations->lastPage(),
                    'per_page' => $reservations->perPage(),
                    'total' => $reservations->total(),
                ]
            ]);
        } catch (\Throwable $e) {
            \Log::error('ReservationController@myReservations: exception', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load reservations'
            ], 500);
        }
    }

    /**
     * Get restaurant reservations (for staff/owners)
     */
    public function restaurantReservations(Request $request, string $restaurantId): JsonResponse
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
                'message' => 'Only restaurant staff and owners can view restaurant reservations'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $restaurantId) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view reservations for your assigned restaurant'
            ], 403);
        }

        if ($user->isOwner() && $restaurant->owner_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view reservations for your own restaurants'
            ], 403);
        }

        $query = Reservation::with(['customer', 'table'])
            ->where('restaurant_id', $restaurantId);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by date
        if ($request->has('date')) {
            $query->whereDate('reservation_date', $request->date);
        }

        // Filter by date range
        if ($request->has('date_from')) {
            $query->where('reservation_date', '>=', $request->date_from);
        }

        if ($request->has('date_to')) {
            $query->where('reservation_date', '<=', $request->date_to);
        }

        // Sort by
        $sortBy = $request->get('sort_by', 'reservation_date');
        $sortOrder = $request->get('sort_order', 'asc');
        
        $allowedSortFields = ['reservation_date', 'created_at', 'status'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $reservations = $query->paginate($request->get('per_page', 20));

        return response()->json([
            'success' => true,
            'data' => $reservations->items(),
            'pagination' => [
                'current_page' => $reservations->currentPage(),
                'last_page' => $reservations->lastPage(),
                'per_page' => $reservations->perPage(),
                'total' => $reservations->total(),
            ]
        ]);
    }

    /**
     * Get available tables for a restaurant on a specific date/time
     */
    public function getAvailableTables(Request $request, string $restaurantId): JsonResponse
    {
        $restaurant = Restaurant::find($restaurantId);
        
        if (!$restaurant) {
            return response()->json([
                'success' => false,
                'message' => 'Restaurant not found'
            ], 404);
        }

        if (!$restaurant->settings['accepts_reservations']) {
            return response()->json([
                'success' => false,
                'message' => 'This restaurant is not accepting reservations at the moment'
            ], 400);
        }

        $validator = Validator::make($request->all(), [
            'date' => 'required|date|after_or_equal:today',
            'time' => 'required|date_format:H:i',
            'party_size' => 'required|integer|min:1|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $date = $request->date;
        $time = $request->time;
        $partySize = $request->party_size;

        // Get all tables for the restaurant
        $tables = Table::where('restaurant_id', $restaurantId)
            ->where('is_active', true)
            ->get();

        $availableTables = [];

        foreach ($tables as $table) {
            // Check if table can accommodate the party size
            if ($table->capacity >= $partySize) {
                // Check if table is available at the requested time
                $isAvailable = $table->isAvailableFor($date, $time, $partySize);
                
                if ($isAvailable) {
                    $availableTables[] = [
                        'id' => $table->_id,
                        'name' => $table->name,
                        'capacity' => $table->capacity,
                        'type' => $table->type,
                        'location' => $table->location,
                    ];
                }
            }
        }

        return response()->json([
            'success' => true,
            'data' => $availableTables
        ]);
    }

    /**
     * Create a new reservation (for customers)
     */
    public function store(Request $request): JsonResponse
    {
        $user = Auth::user();
        
        if (!$user->isCustomer()) {
            return response()->json([
                'success' => false,
                'message' => 'Only customers can make reservations'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'restaurant_id' => 'required|string|exists:restaurants,_id',
            'table_id' => 'required|string|exists:tables,_id',
            'reservation_date' => 'required|date|after_or_equal:today',
            'reservation_time' => 'required|date_format:H:i',
            'party_size' => 'required|integer|min:1|max:20',
            'special_requests' => 'nullable|string|max:500',
            'contact_phone' => 'required|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $restaurant = Restaurant::find($request->restaurant_id);
        
        if (!$restaurant->settings['accepts_reservations']) {
            return response()->json([
                'success' => false,
                'message' => 'This restaurant is not accepting reservations at the moment'
            ], 400);
        }

        $table = Table::find($request->table_id);
        
        if ($table->restaurant_id !== $request->restaurant_id) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid table for this restaurant'
            ], 400);
        }

        if ($table->capacity < $request->party_size) {
            return response()->json([
                'success' => false,
                'message' => 'Table capacity is insufficient for party size'
            ], 400);
        }

        // Check if table is available
        if (!$table->isAvailableFor($request->reservation_date, $request->reservation_time, $request->party_size)) {
            return response()->json([
                'success' => false,
                'message' => 'Table is not available at the requested time'
            ], 400);
        }

        // Check restaurant hours
        $dayOfWeek = strtolower(Carbon::parse($request->reservation_date)->format('l'));
        $reservationTime = Carbon::parse($request->reservation_time);
        $openTime = Carbon::parse($restaurant->hours[$dayOfWeek]['open']);
        $closeTime = Carbon::parse($restaurant->hours[$dayOfWeek]['close']);

        if ($reservationTime < $openTime || $reservationTime > $closeTime) {
            return response()->json([
                'success' => false,
                'message' => 'Reservation time is outside restaurant hours'
            ], 400);
        }

        $reservation = new Reservation([
            'restaurant_id' => $request->restaurant_id,
            'customer_id' => $user->_id,
            'table_id' => $request->table_id,
            'reservation_date' => $request->reservation_date,
            'reservation_time' => $request->reservation_time,
            'party_size' => $request->party_size,
            'status' => 'pending',
            'special_requests' => $request->special_requests,
            'contact_phone' => $request->contact_phone,
        ]);

        $reservation->save();

        return response()->json([
            'success' => true,
            'message' => 'Reservation created successfully',
            'data' => $reservation->load(['restaurant', 'table'])
        ], 201);
    }

    /**
     * Get a specific reservation
     */
    public function show(string $reservationId): JsonResponse
    {
        $user = Auth::user();
        $reservation = Reservation::with(['restaurant', 'table', 'customer'])
            ->find($reservationId);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservation not found'
            ], 404);
        }

        // Check if user can view this reservation
        if ($user->isCustomer() && $reservation->customer_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view your own reservations'
            ], 403);
        }

        if (($user->isStaff() || $user->isOwner()) && $reservation->restaurant_id !== $user->restaurant_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only view reservations for your restaurant'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $reservation
        ]);
    }

    /**
     * Update reservation status (for restaurant staff/owners)
     */
    public function updateStatus(Request $request, string $reservationId): JsonResponse
    {
        $user = Auth::user();
        $reservation = Reservation::find($reservationId);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservation not found'
            ], 404);
        }

        if (!$user->isStaff() && !$user->isOwner()) {
            return response()->json([
                'success' => false,
                'message' => 'Only restaurant staff and owners can update reservation status'
            ], 403);
        }

        if ($user->isStaff() && $user->restaurant_id !== $reservation->restaurant_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only update reservations for your assigned restaurant'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'required|in:pending,confirmed,cancelled,completed',
            'notes' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $reservation->update([
            'status' => $request->status,
            'notes' => $request->notes,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Reservation status updated successfully',
            'data' => $reservation->load(['restaurant', 'table', 'customer'])
        ]);
    }

    /**
     * Cancel a reservation (for customers)
     */
    public function cancel(string $reservationId): JsonResponse
    {
        $user = Auth::user();
        $reservation = Reservation::find($reservationId);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservation not found'
            ], 404);
        }

        if (!$user->isCustomer() || $reservation->customer_id !== $user->_id) {
            return response()->json([
                'success' => false,
                'message' => 'You can only cancel your own reservations'
            ], 403);
        }

        if (!in_array($reservation->status, ['pending', 'confirmed'])) {
            return response()->json([
                'success' => false,
                'message' => 'Reservation cannot be cancelled at this stage'
            ], 400);
        }

        $reservation->update(['status' => 'cancelled']);

        return response()->json([
            'success' => true,
            'message' => 'Reservation cancelled successfully',
            'data' => $reservation
        ]);
    }

    /**
     * Get reservation statistics for a restaurant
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
                'message' => 'Only restaurant staff and owners can view reservation statistics'
            ], 403);
        }

        // Get reservation statistics
        $stats = [
            'total_reservations' => Reservation::where('restaurant_id', $restaurantId)->count(),
            'pending_reservations' => Reservation::where('restaurant_id', $restaurantId)->where('status', 'pending')->count(),
            'confirmed_reservations' => Reservation::where('restaurant_id', $restaurantId)->where('status', 'confirmed')->count(),
            'cancelled_reservations' => Reservation::where('restaurant_id', $restaurantId)->where('status', 'cancelled')->count(),
            'completed_reservations' => Reservation::where('restaurant_id', $restaurantId)->where('status', 'completed')->count(),
            'today_reservations' => Reservation::where('restaurant_id', $restaurantId)->whereDate('reservation_date', today())->count(),
            'tomorrow_reservations' => Reservation::where('restaurant_id', $restaurantId)->whereDate('reservation_date', today()->addDay())->count(),
            'average_party_size' => Reservation::where('restaurant_id', $restaurantId)->avg('party_size'),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }
}

