<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Message;
use Illuminate\Support\Facades\DB;

class UpdateMessageReadStatus extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'messages:update-read-status';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Update existing messages to have is_read field';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Updating message read status...');
        
        try {
            // Update messages that don't have is_read field
            $updated = Message::whereNull('is_read')
                ->update(['is_read' => false]);
            
            $this->info("Updated {$updated} messages with is_read field.");
            
            // Also ensure all messages have updated_at field
            $updatedAt = Message::whereNull('updated_at')
                ->update(['updated_at' => now()]);
            
            $this->info("Updated {$updatedAt} messages with updated_at field.");
            
            $this->info('Message read status update completed successfully!');
            
        } catch (\Exception $e) {
            $this->error('Error updating messages: ' . $e->getMessage());
            return 1;
        }
        
        return 0;
    }
}
