<?php

namespace App\Models;

class Restaurant extends BaseModel
{
    protected $collection = 'restaurants';
    protected $fillable = [
        'name',
        'description',
        'cuisine_type',
        'owner_id',
        'address',
        'contact',
        'hours',
        'settings',
        'rating',
        'review_count',
        'logo',
        'banner_image',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'address' => 'array',
        'contact' => 'array',
        'hours' => 'array',
        'settings' => 'array',
        'rating' => 'float',
        'review_count' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the owner of this restaurant.
     */
    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id', '_id');
    }

    /**
     * Get the staff members for this restaurant.
     */
    public function staff()
    {
        return $this->hasMany(User::class, 'restaurant_id', '_id');
    }

    /**
     * Get the menu categories for this restaurant.
     */
    public function menuCategories()
    {
        return $this->hasMany(MenuCategory::class, 'restaurant_id', '_id');
    }

    /**
     * Get the menu items for this restaurant.
     */
    public function menuItems()
    {
        return $this->hasMany(MenuItem::class, 'restaurant_id', '_id');
    }

    /**
     * Get the orders for this restaurant.
     */
    public function orders()
    {
        return $this->hasMany(Order::class, 'restaurant_id', '_id');
    }

    /**
     * Get the reservations for this restaurant.
     */
    public function reservations()
    {
        return $this->hasMany(Reservation::class, 'restaurant_id', '_id');
    }

    /**
     * Get the reviews for this restaurant.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'restaurant_id', '_id');
    }

    /**
     * Get the tables for this restaurant.
     */
    public function tables()
    {
        return $this->hasMany(Table::class, 'restaurant_id', '_id');
    }

    /**
     * Get the favorites for this restaurant.
     */
    public function favorites()
    {
        return $this->hasMany(Favorite::class, 'restaurant_id', '_id');
    }

    /**
     * Get the average rating for this restaurant.
     */
    public function getAverageRatingAttribute()
    {
        return $this->reviews()->avg('rating') ?? 0;
    }

    /**
     * Get the total number of reviews for this restaurant.
     */
    public function getReviewCountAttribute()
    {
        return $this->reviews()->count();
    }

    /**
     * Check if restaurant accepts reservations.
     */
    public function acceptsReservations()
    {
        return $this->settings['accepts_reservations'] ?? false;
    }

    /**
     * Check if restaurant accepts orders.
     */
    public function acceptsOrders()
    {
        return $this->settings['accepts_orders'] ?? false;
    }

    /**
     * Check if restaurant offers delivery.
     */
    public function offersDelivery()
    {
        return $this->settings['delivery_available'] ?? false;
    }

    /**
     * Check if restaurant offers pickup.
     */
    public function offersPickup()
    {
        return $this->settings['pickup_available'] ?? false;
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

