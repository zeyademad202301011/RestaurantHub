<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class BaseModel extends Model
{
    protected $connection = 'mongodb';
    protected $guarded = [];
}
