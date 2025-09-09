<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Property;
use App\Models\Message;
use App\Models\Favorite;
use Illuminate\Support\Facades\Hash;

class SampleDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample users
        $users = [
            [
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => Hash::make('password123'),
                'role' => 'job_seeker',
                'title' => 'Software Engineer',
                'location' => 'New York, NY',
                'bio' => 'Experienced software engineer with 5+ years in web development.',
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane@example.com',
                'password' => Hash::make('password123'),
                'role' => 'employer',
                'title' => 'HR Manager',
                'location' => 'San Francisco, CA',
                'bio' => 'HR professional with expertise in talent acquisition.',
            ],
            [
                'name' => 'Mike Johnson',
                'email' => 'mike@example.com',
                'password' => Hash::make('password123'),
                'role' => 'job_seeker',
                'title' => 'Data Scientist',
                'location' => 'Austin, TX',
                'bio' => 'Data scientist passionate about machine learning and AI.',
            ],
        ];

        foreach ($users as $userData) {
            User::create($userData);
        }

        // Create sample jobs
        $jobs = [
            [
                'title' => 'Senior Software Engineer',
                'description' => 'We are looking for a senior software engineer to join our team. Experience with React, Node.js, and MongoDB required.',
                'price' => 120000,
                'city' => 'New York',
                'district' => 'Manhattan',
                'rooms' => 5,
                'baths' => 3,
                'area' => 2000,
                'features' => ['Remote work', 'Health insurance', '401k'],
                'owner_id' => User::where('email', 'jane@example.com')->first()->_id,
            ],
            [
                'title' => 'Frontend Developer',
                'description' => 'Join our frontend team to build amazing user experiences. Strong knowledge of React and TypeScript required.',
                'price' => 95000,
                'city' => 'San Francisco',
                'district' => 'SOMA',
                'rooms' => 3,
                'baths' => 2,
                'area' => 1500,
                'features' => ['Flexible hours', 'Stock options', 'Free lunch'],
                'owner_id' => User::where('email', 'jane@example.com')->first()->_id,
            ],
            [
                'title' => 'Data Scientist',
                'description' => 'Help us build the future of AI. Experience with Python, TensorFlow, and big data required.',
                'price' => 110000,
                'city' => 'Austin',
                'district' => 'Downtown',
                'rooms' => 4,
                'baths' => 2,
                'area' => 1800,
                'features' => ['Remote work', 'Conference budget', 'Research time'],
                'owner_id' => User::where('email', 'jane@example.com')->first()->_id,
            ],
            [
                'title' => 'DevOps Engineer',
                'description' => 'Manage our cloud infrastructure and deployment pipelines. AWS, Docker, and Kubernetes experience required.',
                'price' => 105000,
                'city' => 'Seattle',
                'district' => 'Belltown',
                'rooms' => 4,
                'baths' => 2,
                'area' => 1600,
                'features' => ['On-call rotation', 'Training budget', 'Home office setup'],
                'owner_id' => User::where('email', 'jane@example.com')->first()->_id,
            ],
            [
                'title' => 'Product Manager',
                'description' => 'Lead product strategy and development. Experience with agile methodologies and user research required.',
                'price' => 115000,
                'city' => 'Boston',
                'district' => 'Back Bay',
                'rooms' => 5,
                'baths' => 3,
                'area' => 2200,
                'features' => ['Product ownership', 'Team leadership', 'Strategic planning'],
                'owner_id' => User::where('email', 'jane@example.com')->first()->_id,
            ],
        ];

        foreach ($jobs as $jobData) {
            Property::create($jobData);
        }

        // Create sample messages
        $messages = [
            [
                'sender_id' => User::where('email', 'john@example.com')->first()->_id,
                'receiver_id' => User::where('email', 'jane@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Senior Software Engineer')->first()->_id,
                'content' => 'Hi! I\'m very interested in the Senior Software Engineer position. I have 5+ years of experience with React and Node.js. Would love to discuss this opportunity further.',
            ],
            [
                'sender_id' => User::where('email', 'jane@example.com')->first()->_id,
                'receiver_id' => User::where('email', 'john@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Senior Software Engineer')->first()->_id,
                'content' => 'Thank you for your interest! Your background looks great. Let\'s schedule a call to discuss the role in more detail. Are you available this week?',
            ],
            [
                'sender_id' => User::where('email', 'mike@example.com')->first()->_id,
                'receiver_id' => User::where('email', 'jane@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Data Scientist')->first()->_id,
                'content' => 'Hello! I saw your Data Scientist position and I\'m very interested. I have experience with Python, TensorFlow, and big data processing. Would love to learn more about the role.',
            ],
        ];

        foreach ($messages as $messageData) {
            Message::create($messageData);
        }

        // Create sample favorites
        $favorites = [
            [
                'user_id' => User::where('email', 'john@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Senior Software Engineer')->first()->_id,
            ],
            [
                'user_id' => User::where('email', 'john@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Frontend Developer')->first()->_id,
            ],
            [
                'user_id' => User::where('email', 'mike@example.com')->first()->_id,
                'job_id' => Property::where('title', 'Data Scientist')->first()->_id,
            ],
        ];

        foreach ($favorites as $favoriteData) {
            Favorite::create($favoriteData);
        }

        $this->command->info('Sample data created successfully!');
    }
}
