<?php

namespace App\Models;

class Review extends BaseModel
{
    protected $collection = 'reviews';
    protected $fillable = [
        'restaurant_id',
        'customer_id',
        'order_id',
        'menu_item_id',
        'rating',
        'comment',
        'food_rating',
        'service_rating',
        'atmosphere_rating',
        'images',
        'is_verified',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'restaurant_id' => 'string',
        'customer_id' => 'string',
        'order_id' => 'string',
        'menu_item_id' => 'string',
        'rating' => 'integer',
        'food_rating' => 'integer',
        'service_rating' => 'integer',
        'atmosphere_rating' => 'integer',
        'images' => 'array',
        'is_verified' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the restaurant for this review.
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the customer for this review.
     */
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id', '_id');
    }

    /**
     * Get the order for this review.
     */
    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id', '_id');
    }

    /**
     * Get the menu item for this review.
     */
    public function menuItem()
    {
        return $this->belongsTo(MenuItem::class, 'menu_item_id', '_id');
    }

    /**
     * Get the average rating.
     */
    public function getAverageRatingAttribute()
    {
        $ratings = array_filter([
            $this->food_rating,
            $this->service_rating,
            $this->atmosphere_rating
        ]);

        return !empty($ratings) ? array_sum($ratings) / count($ratings) : $this->rating;
    }

    /**
     * Get star rating display.
     */
    public function getStarRatingAttribute()
    {
        $rating = $this->rating;
        $stars = '';
        
        for ($i = 1; $i <= 5; $i++) {
            if ($i <= $rating) {
                $stars .= '★';
            } else {
                $stars .= '☆';
            }
        }
        
        return $stars;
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
