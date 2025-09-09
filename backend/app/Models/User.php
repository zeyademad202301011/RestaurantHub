<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use MongoDB\Laravel\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use App\Models\PersonalAccessToken;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $connection = 'mongodb';
    protected $collection = 'users';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'email_verified_at',
        // Extended profile fields
        'title',
        'phone',
        'location',
        'bio',
        'linkedin',
        'github',
        'website',
        'profilePhoto',
        'skills',
        'experiences',
        'education',
        'certificates',
        'projects',
        // Restaurant specific fields
        'address',
        'preferences',
        'dietary_restrictions',
        'favorite_cuisines',
        'notification_preferences',
        // Staff specific fields
        'restaurant_id',
        'position',
        'schedule',
        'permissions',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'skills' => 'array',
            'experiences' => 'array',
            'education' => 'array',
            'certificates' => 'array',
            'projects' => 'array',
            'address' => 'array',
            'preferences' => 'array',
            'dietary_restrictions' => 'array',
            'favorite_cuisines' => 'array',
            'notification_preferences' => 'array',
            'schedule' => 'array',
            'permissions' => 'array',
        ];
    }

    /**
     * Override tokens relationship to point to Mongo collection.
     */
    public function tokens()
    {
        return $this->hasMany(PersonalAccessToken::class, 'tokenable_id');
    }

    /**
     * Get the restaurants owned by this user.
     */
    public function ownedRestaurants()
    {
        return $this->hasMany(Restaurant::class, 'owner_id', '_id');
    }

    /**
     * Get the restaurant where this user works (for staff).
     */
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id', '_id');
    }

    /**
     * Get the orders placed by this customer.
     */
    public function orders()
    {
        return $this->hasMany(Order::class, 'customer_id', '_id');
    }

    /**
     * Get the reservations made by this customer.
     */
    public function reservations()
    {
        return $this->hasMany(Reservation::class, 'customer_id', '_id');
    }

    /**
     * Get the reviews written by this customer.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'customer_id', '_id');
    }

    /**
     * Get the favorites saved by this customer.
     */
    public function favorites()
    {
        return $this->hasMany(Favorite::class, 'customer_id', '_id');
    }

    /**
     * Check if user is a customer
     */
    public function isCustomer()
    {
        return $this->role === 'customer';
    }

    /**
     * Check if user is a staff member
     */
    public function isStaff()
    {
        return $this->role === 'staff';
    }

    /**
     * Check if user is a restaurant owner
     */
    public function isOwner()
    {
        return $this->role === 'owner';
    }

    /**
     * Check if user is an admin
     */
    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    /**
     * Create a Sanctum-compatible personal access token stored in MongoDB.
     */
    public function issueToken(string $name = 'api', array $abilities = ['*']): array
    {
        $plainText = Str::random(40);
        $hashed = hash('sha256', $plainText);

        $token = PersonalAccessToken::create([
            'name' => $name,
            'token' => $hashed,
            'abilities' => $abilities,
            'tokenable_type' => static::class,
            'tokenable_id' => (string) $this->_id,
        ]);
        
        return [
            'model' => $token,
            'plainTextToken' => (string) $token->_id . '|' . $plainText,
        ];
    }
}
