<?php

namespace App\Models;

class Message extends BaseModel
{
    protected $collection = 'messages';
    protected $fillable = [
        'sender_id',
        'receiver_id', 
        'job_id',
        'order_id',
        'content',
        'type',
        'is_read',
        'created_at',
        'updated_at'
    ];
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'is_read' => 'boolean'
    ];

    /**
     * Get the sender of the message
     */
    public function sender()
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    /**
     * Get the receiver of the message
     */
    public function receiver()
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    /**
     * Get the job associated with the message
     */
    public function job()
    {
        return $this->belongsTo(Property::class, 'job_id');
    }

    /**
     * Get the order associated with the message
     */
    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id', '_id');
    }

    /**
     * Mark message as read
     */
    public function markAsRead()
    {
        $this->update(['is_read' => true]);
    }

    /**
     * Scope for unread messages
     */
    public function scopeUnread($query)
    {
        return $query->where('is_read', false);
    }

    /**
     * Scope for order-related messages
     */
    public function scopeOrderMessages($query)
    {
        return $query->where('type', 'order');
    }
}
