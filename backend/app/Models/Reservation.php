<?php

namespace App\Models;

class Reservation extends BaseModel
{
    protected $collection = 'reservations';
    protected $fillable = [
        'restaurant_id',
        'customer_id',
        'table_id',
        'reservation_date',
        'reservation_time',
        'party_size',
        'status',
        'special_requests',
        'contact_phone',
        'contact_email',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'restaurant_id' => 'string',
        'customer_id' => 'string',
        'table_id' => 'string',
        'reservation_date' => 'date',
        'reservation_time' => 'string',
        'party_size' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the restaurant for this reservation.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the customer for this reservation.
     */
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id', '_id');
    }

    /**
     * Get the table for this reservation.
     */
    public function table()
    {
        return $this->belongsTo(Table::class, 'table_id', '_id');
    }

    /**
     * Check if reservation is pending.
     */
    public function isPending()
    {
        return $this->status === 'pending';
    }

    /**
     * Check if reservation is confirmed.
     */
    public function isConfirmed()
    {
        return $this->status === 'confirmed';
    }

    /**
     * Check if reservation is cancelled.
     */
    public function isCancelled()
    {
        return $this->status === 'cancelled';
    }

    /**
     * Check if reservation is completed.
     */
    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    /**
     * Get reservation status display name.
     */
    public function getStatusDisplayAttribute()
    {
        $statuses = [
            'pending' => 'Pending',
            'confirmed' => 'Confirmed',
            'cancelled' => 'Cancelled',
            'completed' => 'Completed'
        ];

        return $statuses[$this->status] ?? $this->status;
    }

    /**
     * Get formatted date and time.
     */
    public function getFormattedDateTimeAttribute()
    {
        $date = $this->date ? $this->date->format('M d, Y') : '';
        return $date . ' at ' . $this->time;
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
        if (isset($array['reservation_date']) && $array['reservation_date'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['reservation_date'] = $array['reservation_date']->toDateTime()->format('Y-m-d');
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

