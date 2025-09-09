<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Restaurant;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use App\Models\Table;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RestaurantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Create restaurant owner
        $owner = User::create([
            'name' => 'Restaurant Owner',
            'email' => 'owner@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'owner',
            'email_verified_at' => now(),
        ]);

        // Create staff member
        $staff = User::create([
            'name' => 'Staff Member',
            'email' => 'staff@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'staff',
            'restaurant_id' => null, // Will be set after restaurant creation
            'position' => 'Server',
            'email_verified_at' => now(),
        ]);

        // Create sample customer
        $customer = User::create([
            'name' => 'John Customer',
            'email' => 'customer@example.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
            'phone' => '+1234567890',
            'address' => [
                'street' => '123 Main St',
                'city' => 'New York',
                'state' => 'NY',
                'zip' => '10001'
            ],
            'preferences' => [
                'dietary_restrictions' => [],
                'favorite_cuisines' => ['Italian', 'Mexican'],
                'notification_preferences' => [
                    'email' => true,
                    'sms' => false,
                    'push' => true
                ]
            ],
            'email_verified_at' => now(),
        ]);

        // Create sample restaurant
        $restaurant = Restaurant::create([
            'name' => 'Tasty Bites Restaurant',
            'description' => 'A cozy restaurant serving delicious food in a warm atmosphere.',
            'cuisine_type' => 'American',
            'owner_id' => $owner->_id,
            'address' => [
                'street' => '456 Restaurant Ave',
                'city' => 'New York',
                'state' => 'NY',
                'zip' => '10002',
                'coordinates' => [40.7128, -74.0060]
            ],
            'contact' => [
                'phone' => '+1234567890',
                'email' => 'info@tastybites.com',
                'website' => 'https://tastybites.com'
            ],
            'hours' => [
                'monday' => ['open' => '11:00', 'close' => '22:00'],
                'tuesday' => ['open' => '11:00', 'close' => '22:00'],
                'wednesday' => ['open' => '11:00', 'close' => '22:00'],
                'thursday' => ['open' => '11:00', 'close' => '22:00'],
                'friday' => ['open' => '11:00', 'close' => '23:00'],
                'saturday' => ['open' => '10:00', 'close' => '23:00'],
                'sunday' => ['open' => '10:00', 'close' => '21:00']
            ],
            'settings' => [
                'accepts_reservations' => true,
                'accepts_orders' => true,
                'delivery_available' => true,
                'pickup_available' => true,
                'max_party_size' => 20
            ],
            'rating' => 4.5,
            'review_count' => 25,
        ]);

        // Update staff member with restaurant ID
        $staff->update(['restaurant_id' => $restaurant->_id]);

        // Create menu categories
        $appetizers = MenuCategory::create([
            'restaurant_id' => $restaurant->_id,
            'name' => 'Appetizers',
            'description' => 'Start your meal with our delicious appetizers',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $mainDishes = MenuCategory::create([
            'restaurant_id' => $restaurant->_id,
            'name' => 'Main Dishes',
            'description' => 'Our signature main dishes',
            'sort_order' => 2,
            'is_active' => true,
        ]);

        $desserts = MenuCategory::create([
            'restaurant_id' => $restaurant->_id,
            'name' => 'Desserts',
            'description' => 'Sweet endings to your meal',
            'sort_order' => 3,
            'is_active' => true,
        ]);

        $beverages = MenuCategory::create([
            'restaurant_id' => $restaurant->_id,
            'name' => 'Beverages',
            'description' => 'Refreshing drinks and cocktails',
            'sort_order' => 4,
            'is_active' => true,
        ]);

        // Create menu items
        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $appetizers->_id,
            'name' => 'Bruschetta',
            'description' => 'Toasted bread topped with tomatoes, garlic, and fresh basil',
            'price' => 8.99,
            'ingredients' => ['bread', 'tomatoes', 'garlic', 'basil', 'olive oil'],
            'allergens' => ['gluten'],
            'is_available' => true,
            'is_featured' => true,
            'preparation_time' => 10,
        ]);

        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $appetizers->_id,
            'name' => 'Mozzarella Sticks',
            'description' => 'Crispy breaded mozzarella sticks served with marinara sauce',
            'price' => 9.99,
            'ingredients' => ['mozzarella cheese', 'breadcrumbs', 'eggs', 'marinara sauce'],
            'allergens' => ['gluten', 'dairy'],
            'is_available' => true,
            'is_featured' => false,
            'preparation_time' => 8,
        ]);

        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $mainDishes->_id,
            'name' => 'Grilled Salmon',
            'description' => 'Fresh Atlantic salmon grilled to perfection with seasonal vegetables',
            'price' => 24.99,
            'ingredients' => ['salmon', 'vegetables', 'lemon', 'herbs'],
            'allergens' => ['fish'],
            'is_available' => true,
            'is_featured' => true,
            'preparation_time' => 20,
        ]);

        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $mainDishes->_id,
            'name' => 'Beef Burger',
            'description' => 'Juicy beef patty with lettuce, tomato, and special sauce',
            'price' => 16.99,
            'ingredients' => ['beef', 'bun', 'lettuce', 'tomato', 'onion', 'cheese'],
            'allergens' => ['gluten', 'dairy'],
            'is_available' => true,
            'is_featured' => false,
            'preparation_time' => 15,
        ]);

        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $desserts->_id,
            'name' => 'Chocolate Lava Cake',
            'description' => 'Warm chocolate cake with molten center, served with vanilla ice cream',
            'price' => 12.99,
            'ingredients' => ['chocolate', 'flour', 'eggs', 'butter', 'vanilla ice cream'],
            'allergens' => ['gluten', 'dairy', 'eggs'],
            'is_available' => true,
            'is_featured' => true,
            'preparation_time' => 12,
        ]);

        MenuItem::create([
            'restaurant_id' => $restaurant->_id,
            'category_id' => $beverages->_id,
            'name' => 'Fresh Lemonade',
            'description' => 'Homemade lemonade with fresh lemons and mint',
            'price' => 4.99,
            'ingredients' => ['lemons', 'sugar', 'water', 'mint'],
            'allergens' => [],
            'is_available' => true,
            'is_featured' => false,
            'preparation_time' => 5,
        ]);

        // Create tables
        Table::create([
            'restaurant_id' => $restaurant->_id,
            'table_number' => '1',
            'capacity' => 2,
            'location' => 'Window',
            'is_available' => true,
            'table_type' => 'Intimate',
        ]);

        Table::create([
            'restaurant_id' => $restaurant->_id,
            'table_number' => '2',
            'capacity' => 4,
            'location' => 'Center',
            'is_available' => true,
            'table_type' => 'Standard',
        ]);

        Table::create([
            'restaurant_id' => $restaurant->_id,
            'table_number' => '3',
            'capacity' => 6,
            'location' => 'Back',
            'is_available' => true,
            'table_type' => 'Large',
        ]);

        Table::create([
            'restaurant_id' => $restaurant->_id,
            'table_number' => '4',
            'capacity' => 8,
            'location' => 'Patio',
            'is_available' => true,
            'table_type' => 'Outdoor',
        ]);

        $this->command->info('Restaurant data seeded successfully!');
        $this->command->info('Admin: admin@restaurant.com / password');
        $this->command->info('Owner: owner@restaurant.com / password');
        $this->command->info('Staff: staff@restaurant.com / password');
        $this->command->info('Customer: customer@example.com / password');
    }
}

