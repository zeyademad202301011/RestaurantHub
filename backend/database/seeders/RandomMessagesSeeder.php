<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Property;
use App\Models\Message;
use Illuminate\Support\Str;

class RandomMessagesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::all();
        $jobs = Property::all();
        
        if ($users->count() < 2 || $jobs->count() < 1) {
            $this->command->info('Need at least 2 users and 1 job to create messages');
            return;
        }

        $messages = [
            'Hi! I\'m very interested in this position. I have relevant experience and would love to discuss this opportunity.',
            'Thank you for posting this job. I believe my skills align perfectly with your requirements.',
            'I\'m excited about this role! Could you tell me more about the team and company culture?',
            'This position looks great! I have experience in the technologies you mentioned.',
            'Hi there! I saw your job posting and I\'m very interested. When would be a good time to discuss this?',
            'Thank you for considering my application. I\'m looking forward to hearing from you.',
            'I have a few questions about the role. Would it be possible to schedule a call?',
            'This opportunity sounds perfect for my career goals. I\'d love to learn more.',
            'Hi! I\'m interested in this position. Could you share more details about the day-to-day responsibilities?',
            'Thank you for the opportunity to apply. I\'m excited about the possibility of joining your team.',
            'I have experience with the technologies you mentioned. Would love to discuss how I can contribute.',
            'This role aligns perfectly with my career objectives. Looking forward to the next steps.',
            'Hi! I\'m very interested in this position. What\'s the best way to proceed with the application?',
            'Thank you for posting this opportunity. I believe I would be a great fit for this role.',
            'I\'m excited about this position! Could you tell me more about the growth opportunities?',
        ];

        // Create 20 random messages
        for ($i = 0; $i < 20; $i++) {
            $sender = $users->random();
            $receiver = $users->where('_id', '!=', $sender->_id)->random();
            $job = $jobs->random();
            
            Message::create([
                'sender_id' => $sender->_id,
                'receiver_id' => $receiver->_id,
                'job_id' => $job->_id,
                'content' => $messages[array_rand($messages)],
                'created_at' => now()->subDays(rand(1, 30)),
            ]);
        }

        $this->command->info('Random messages created successfully!');
    }
}
