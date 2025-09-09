<?php

namespace App\Models;

class Table extends BaseModel
{
    protected $collection = 'tables';
    protected $fillable = [
        'restaurant_id',
        'table_number',
        'capacity',
        'location',
        'is_available',
        'table_type',
        'description',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'restaurant_id' => 'string',
        'capacity' => 'integer',
        'is_available' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the restaurant for this table.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the reservations for this table.
     */
    public function reservations()
    {
        return $this->hasMany(Reservation::class, 'table_id', '_id');
    }

    /**
     * Get active reservations for this table.
     */
    public function activeReservations()
    {
        return $this->reservations()
            ->where('status', '!=', 'cancelled')
            ->where('status', '!=', 'completed');
    }

    /**
     * Check if table is available for a specific date and time.
     */
    public function isAvailableFor($date, $time, $partySize = null)
    {
        if (!$this->is_available) {
            return false;
        }

        // Check if party size fits table capacity
        if ($partySize && $partySize > $this->capacity) {
            return false;
        }

        // Check for conflicting reservations
        $conflictingReservation = $this->reservations()
            ->where('reservation_date', $date)
            ->where('reservation_time', $time)
            ->where('status', '!=', 'cancelled')
            ->first();

        return !$conflictingReservation;
    }

    /**
     * Get table display name.
     */
    public function getDisplayNameAttribute()
    {
        return "Table {$this->table_number} ({$this->capacity} seats)";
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
        if (isset($array['created_at']) && $array['created_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['created_at'] = $array['created_at']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        if (isset($array['updated_at']) && $array['updated_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['updated_at'] = $array['updated_at']->toDateTime()->format('Y-m-d H:i:s');
        }
        
        return $array;
    }
}

