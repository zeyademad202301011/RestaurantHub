<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\JobApplication;
use App\Models\User;
use App\Models\Property;

class JobApplicationsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::where('role', 'job_seeker')->get();
        $jobs = Property::all();
        
        if ($users->count() < 1 || $jobs->count() < 1) {
            $this->command->info('Need at least 1 job seeker and 1 job to create applications');
            return;
        }

        $statuses = ['pending', 'reviewed', 'shortlisted', 'interviewed', 'accepted', 'rejected'];
        $coverLetters = [
            'I am very interested in this position and believe my skills align perfectly with your requirements. I have relevant experience in this field and am excited about the opportunity to contribute to your team.',
            'Thank you for considering my application. I am passionate about this role and have been following your company\'s work. I believe I can bring valuable insights and experience to this position.',
            'I am excited to apply for this position. With my background in this industry, I am confident I can make a significant contribution to your organization and help drive success.',
            'This role perfectly matches my career goals and skill set. I am particularly drawn to your company\'s mission and values, and I am eager to be part of your team.',
            'I am writing to express my strong interest in this position. My experience and qualifications make me an ideal candidate, and I am excited about the opportunity to grow with your company.'
        ];

        $notes = [
            'Strong candidate with relevant experience',
            'Good technical skills, needs to improve communication',
            'Excellent cultural fit, recommended for interview',
            'Not a good match for this role',
            'Promising candidate, worth considering',
            'Impressive background, should move to next round'
        ];

        $rejectionReasons = [
            'We found a candidate with more relevant experience',
            'Your skills don\'t quite match our current needs',
            'We\'re looking for someone with different qualifications',
            'The position has been filled internally',
            'We\'ve decided to go in a different direction'
        ];

        foreach ($jobs as $job) {
            // Create 2-5 applications per job
            $numApplications = rand(2, 5);
            
            for ($i = 0; $i < $numApplications; $i++) {
                $applicant = $users->random();
                $status = $statuses[array_rand($statuses)];
                $appliedAt = now()->subDays(rand(1, 30));
                
                $applicationData = [
                    'job_id' => $job->_id,
                    'applicant_id' => $applicant->_id,
                    'employer_id' => $job->owner_id,
                    'status' => $status,
                    'cover_letter' => $coverLetters[array_rand($coverLetters)],
                    'resume_url' => 'https://example.com/resume_' . $applicant->_id . '.pdf',
                    'applied_at' => $appliedAt,
                ];

                // Add additional fields based on status
                if (in_array($status, ['reviewed', 'shortlisted', 'interviewed', 'accepted', 'rejected'])) {
                    $applicationData['reviewed_at'] = $appliedAt->addDays(rand(1, 7));
                    $applicationData['notes'] = $notes[array_rand($notes)];
                }

                if ($status === 'interviewed') {
                    $applicationData['interview_date'] = $appliedAt->addDays(rand(7, 14));
                }

                if ($status === 'rejected') {
                    $applicationData['rejection_reason'] = $rejectionReasons[array_rand($rejectionReasons)];
                }

                JobApplication::create($applicationData);
            }
        }

        $this->command->info('Job applications seeded successfully!');
    }
}
