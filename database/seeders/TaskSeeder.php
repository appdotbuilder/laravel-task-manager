<?php

namespace Database\Seeders;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all users
        $users = User::all();
        
        if ($users->isEmpty()) {
            return;
        }
        
        // Create tasks for each user
        foreach ($users as $user) {
            // Create some regular tasks
            Task::factory()
                ->count(random_int(3, 8))
                ->for($user)
                ->create();
            
            // Create some deadline tasks
            Task::factory()
                ->count(random_int(1, 3))
                ->deadline()
                ->for($user)
                ->create();
            
            // Create some overdue tasks
            Task::factory()
                ->count(random_int(0, 2))
                ->overdue()
                ->for($user)
                ->create();
        }
    }
}