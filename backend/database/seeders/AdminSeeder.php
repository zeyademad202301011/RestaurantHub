<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Check if admin user already exists
        $adminExists = User::where('email', 'admin00@jobfinder.com')->first();
        
        if (!$adminExists) {
            User::create([
                'name' => 'Admin User',
                'email' => 'admin00@jobfinder.com',
                'password' => Hash::make('Zeyademad2006#'),
                'role' => 'admin',
                'title' => 'System Administrator',
                'email_verified_at' => now(),
            ]);
            
            $this->command->info('Admin user created successfully!');
        } else {
            $this->command->info('Admin user already exists!');
        }
    }
}
