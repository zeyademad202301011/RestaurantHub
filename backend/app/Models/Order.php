<?php

namespace App\Models;

class Order extends BaseModel
{
    protected $collection = 'orders';
    protected $fillable = [
        'restaurant_id',
        'customer_id',
        'items',
        'total_amount',
        'tax',
        'tip',
        'delivery_fee',
        'status',
        'order_type',
        'delivery_address',
        'estimated_delivery_time',
        'actual_delivery_time',
        'payment_method',
        'payment_status',
        'special_instructions',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'restaurant_id' => 'string',
        'customer_id' => 'string',
        'items' => 'array',
        'total_amount' => 'decimal:2',
        'tax' => 'decimal:2',
        'tip' => 'decimal:2',
        'delivery_fee' => 'decimal:2',
        'delivery_address' => 'array',
        'estimated_delivery_time' => 'datetime',
        'actual_delivery_time' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the restaurant for this order.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the customer for this order.
     */
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id', '_id');
    }

    /**
     * Get the order items for this order.
     */
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class, 'order_id', '_id');
    }

    /**
     * Get the review for this order.
     */
    public function review()
    {
        return $this->hasOne(Review::class, 'order_id', '_id');
    }

    /**
     * Check if order is pending.
     */
    public function isPending()
    {
        return $this->status === 'pending';
    }

    /**
     * Check if order is confirmed.
     */
    public function isConfirmed()
    {
        return $this->status === 'confirmed';
    }

    /**
     * Check if order is preparing.
     */
    public function isPreparing()
    {
        return $this->status === 'preparing';
    }

    /**
     * Check if order is ready.
     */
    public function isReady()
    {
        return $this->status === 'ready';
    }

    /**
     * Check if order is delivered.
     */
    public function isDelivered()
    {
        return $this->status === 'delivered';
    }

    /**
     * Check if order is cancelled.
     */
    public function isCancelled()
    {
        return $this->status === 'cancelled';
    }

    /**
     * Check if payment is paid.
     */
    public function isPaid()
    {
        return $this->payment_status === 'paid';
    }

    /**
     * Get formatted total amount.
     */
    public function getFormattedTotalAttribute()
    {
        return '$' . number_format($this->total_amount, 2);
    }

    /**
     * Get order status display name.
     */
    public function getStatusDisplayAttribute()
    {
        $statuses = [
            'pending' => 'Pending',
            'confirmed' => 'Confirmed',
            'preparing' => 'Preparing',
            'ready' => 'Ready',
            'delivered' => 'Delivered',
            'cancelled' => 'Cancelled'
        ];

        return $statuses[$this->status] ?? $this->status;
    }

    /**
     * Convert the model instance to an array.
     *
     * @return array
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Convert MongoDB dates to ISO strings
        if (isset($array['estimated_delivery_time']) && $array['estimated_delivery_time'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['estimated_delivery_time'] = $array['estimated_delivery_time']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        if (isset($array['actual_delivery_time']) && $array['actual_delivery_time'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['actual_delivery_time'] = $array['actual_delivery_time']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        if (isset($array['created_at']) && $array['created_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['created_at'] = $array['created_at']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        if (isset($array['updated_at']) && $array['updated_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['updated_at'] = $array['updated_at']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        return $array;
    }
}

