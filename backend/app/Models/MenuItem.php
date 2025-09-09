<?php

namespace App\Models;

class MenuItem extends BaseModel
{
    protected $collection = 'menu_items';
    protected $fillable = [
        'restaurant_id',
        'category_id',
        'name',
        'description',
        'price',
        'image',
        'ingredients',
        'allergens',
        'nutritional_info',
        'customization_options',
        'availability',
        'is_available',
        'is_featured',
        'preparation_time',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'restaurant_id' => 'string',
        'category_id' => 'string',
        'price' => 'decimal:2',
        'ingredients' => 'array',
        'allergens' => 'array',
        'nutritional_info' => 'array',
        'customization_options' => 'array',
        'availability' => 'array',
        'is_available' => 'boolean',
        'is_featured' => 'boolean',
        'preparation_time' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the restaurant for this menu item.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the category for this menu item.
     */
    public function category()
    {
        return $this->belongsTo(MenuCategory::class, 'category_id', '_id');
    }

    /**
     * Get the orders that include this menu item.
     */
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class, 'menu_item_id', '_id');
    }

    /**
     * Get the reviews for this menu item.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'menu_item_id', '_id');
    }

    /**
     * Get the favorites for this menu item.
     */
    public function favorites()
    {
        return $this->hasMany(Favorite::class, 'menu_item_id', '_id');
    }

    /**
     * Check if menu item is available.
     */
    public function isAvailable()
    {
        return $this->is_available && $this->checkAvailability();
    }

    /**
     * Check availability based on time and special conditions.
     */
    private function checkAvailability()
    {
        if (empty($this->availability)) {
            return true;
        }

        $now = now();
        $currentTime = $now->format('H:i');
        $currentDay = strtolower($now->format('l'));

        // Check if item is available today
        if (isset($this->availability['days']) && !in_array($currentDay, $this->availability['days'])) {
            return false;
        }

        // Check time-based availability
        if (isset($this->availability['time_ranges'])) {
            foreach ($this->availability['time_ranges'] as $range) {
                if ($currentTime >= $range['start'] && $currentTime <= $range['end']) {
                    return true;
                }
            }
            return false;
        }

        return true;
    }

    /**
     * Get formatted price.
     */
    public function getFormattedPriceAttribute()
    {
        return '$' . number_format($this->price, 2);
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

