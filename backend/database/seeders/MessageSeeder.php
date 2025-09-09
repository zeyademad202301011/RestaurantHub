<?php

namespace Database\Seeders;

use App\Models\Message;
use App\Models\User;
use App\Models\Order;
use Illuminate\Database\Seeder;

class MessageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get the customer user
        $customer = User::where('email', 'customer@example.com')->first();
        $owner = User::where('email', 'owner@restaurant.com')->first();
        
        if (!$customer || !$owner) {
            $this->command->warn('Customer or owner user not found. Skipping message seeding.');
            return;
        }

        // Create some test messages
        Message::create([
            'sender_id' => $owner->_id,
            'receiver_id' => $customer->_id,
            'content' => 'Welcome to our restaurant! We hope you enjoy your dining experience. 🍽️',
            'type' => 'welcome',
            'is_read' => false,
            'created_at' => now()->subHours(2),
            'updated_at' => now()->subHours(2),
        ]);

        Message::create([
            'sender_id' => $owner->_id,
            'receiver_id' => $customer->_id,
            'content' => 'Thank you for your recent order! Your food is being prepared with care. 👨‍🍳',
            'type' => 'order',
            'is_read' => false,
            'created_at' => now()->subHours(1),
            'updated_at' => now()->subHours(1),
        ]);

        Message::create([
            'sender_id' => $owner->_id,
            'receiver_id' => $customer->_id,
            'content' => 'Your order is ready for pickup! Please come to the restaurant. 🚀',
            'type' => 'order',
            'is_read' => true,
            'created_at' => now()->subMinutes(30),
            'updated_at' => now()->subMinutes(30),
        ]);

        $this->command->info('Test messages created successfully!');
    }
}
