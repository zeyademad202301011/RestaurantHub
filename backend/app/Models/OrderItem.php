<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model as BaseModel;
use MongoDB\Laravel\Relations\BelongsTo;

class OrderItem extends BaseModel
{
    protected $connection = 'mongodb';
    protected $collection = 'order_items';

    protected $fillable = [
        'order_id',
        'menu_item_id',
        'quantity',
        'unit_price',
        'total_price',
        'customizations',
        'notes',
    ];

    protected $casts = [
        'quantity' => 'integer',
        'unit_price' => 'decimal:2',
        'total_price' => 'decimal:2',
        'customizations' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the order that owns this item
     */
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * Get the menu item
     */
    public function menuItem(): BelongsTo
    {
        return $this->belongsTo(MenuItem::class);
    }

    /**
     * Get formatted unit price
     */
    public function getFormattedUnitPriceAttribute(): string
    {
        return '$' . number_format($this->unit_price, 2);
    }

    /**
     * Get formatted total price
     */
    public function getFormattedTotalPriceAttribute(): string
    {
        return '$' . number_format($this->total_price, 2);
    }

    /**
     * Get customizations as string
     */
    public function getCustomizationsStringAttribute(): string
    {
        if (empty($this->customizations)) {
            return 'No customizations';
        }

        return implode(', ', array_map(function ($customization) {
            return $customization['name'] . ': ' . $customization['value'];
        }, $this->customizations));
    }

    /**
     * Override toArray to format dates for MongoDB
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Format dates for MongoDB
        if (isset($array['created_at'])) {
            $array['created_at'] = $this->created_at->toISOString();
        }
        if (isset($array['updated_at'])) {
            $array['updated_at'] = $this->updated_at->toISOString();
        }
        
        return $array;
    }
}

