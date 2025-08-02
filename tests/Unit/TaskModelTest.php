<?php

namespace Tests\Unit;

use App\Models\Task;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskModelTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test task model relationships.
     */
    public function test_task_belongs_to_user(): void
    {
        $user = User::factory()->create();
        $task = Task::factory()->for($user)->create();

        $this->assertInstanceOf(User::class, $task->user);
        $this->assertEquals($user->id, $task->user->id);
    }

    /**
     * Test task deadline detection.
     */
    public function test_task_deadline_detection(): void
    {
        $user = User::factory()->create();
        
        // Task due in 2 days should be a deadline
        $deadlineTask = Task::factory()->for($user)->create([
            'due_date' => Carbon::now()->addDays(2)->toDateString()
        ]);
        
        // Task due in 5 days should not be a deadline
        $normalTask = Task::factory()->for($user)->create([
            'due_date' => Carbon::now()->addDays(5)->toDateString()
        ]);
        
        // Task with no due date should not be a deadline
        $noDueDateTask = Task::factory()->for($user)->create([
            'due_date' => null
        ]);

        $this->assertTrue($deadlineTask->is_deadline);
        $this->assertFalse($normalTask->is_deadline);
        $this->assertFalse($noDueDateTask->is_deadline);
    }

    /**
     * Test task overdue detection.
     */
    public function test_task_overdue_detection(): void
    {
        $user = User::factory()->create();
        
        // Task due yesterday should be overdue
        $overdueTask = Task::factory()->for($user)->create([
            'due_date' => Carbon::now()->subDay()->toDateString()
        ]);
        
        // Task due tomorrow should not be overdue
        $futureTask = Task::factory()->for($user)->create([
            'due_date' => Carbon::now()->addDay()->toDateString()
        ]);

        $this->assertTrue($overdueTask->is_overdue);
        $this->assertFalse($futureTask->is_overdue);
    }

    /**
     * Test incomplete tasks scope.
     */
    public function test_incomplete_tasks_scope(): void
    {
        $user = User::factory()->create();
        
        Task::factory()->for($user)->create(['status' => 'To Do']);
        Task::factory()->for($user)->create(['status' => 'In Progress']);
        Task::factory()->for($user)->create(['status' => 'Completed']);

        $incompleteTasks = Task::incomplete()->get();
        
        $this->assertCount(2, $incompleteTasks);
        $this->assertTrue($incompleteTasks->every(fn($task) => in_array($task->status, ['To Do', 'In Progress'])));
    }
}