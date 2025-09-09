<?php

namespace App\Models;

class Favorite extends BaseModel
{
    protected $collection = 'favorites';
    protected $fillable = [
        'customer_id',
        'restaurant_id',
        'menu_item_id',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'customer_id' => 'string',
        'restaurant_id' => 'string',
        'menu_item_id' => 'string',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the customer for this favorite.
     */
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id', '_id');
    }

    /**
     * Get the restaurant for this favorite.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the menu item for this favorite.
     */
    public function menuItem()
    {
        return $this->belongsTo(MenuItem::class, 'menu_item_id', '_id');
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
