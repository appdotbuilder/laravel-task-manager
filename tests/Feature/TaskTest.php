<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test dashboard displays incomplete tasks correctly.
     */
    public function test_dashboard_displays_incomplete_tasks(): void
    {
        $user = User::factory()->create();
        
        // Create various tasks
        Task::factory()->todo()->for($user)->create(['title' => 'Todo Task']);
        Task::factory()->inProgress()->for($user)->create(['title' => 'In Progress Task']);
        Task::factory()->completed()->for($user)->create(['title' => 'Completed Task']);
        
        $response = $this->actingAs($user)->get('/dashboard');
        
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('dashboard')
                ->has('incompleteTasks', 2) // Should only show incomplete tasks
                ->has('stats')
        );
    }

    /**
     * Test admin can view all tasks while user can only view own tasks.
     */
    public function test_task_access_control(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        
        Task::factory()->for($user)->create(['title' => 'User Task']);
        Task::factory()->for($otherUser)->create(['title' => 'Other User Task']);
        
        // Admin can see all tasks
        $response = $this->actingAs($admin)->get('/tasks');
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('tasks.data', 2)
        );
        
        // Regular user can only see their own tasks
        $response = $this->actingAs($user)->get('/tasks');
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('tasks.data', 1)
        );
    }

    /**
     * Test creating a new task.
     */
    public function test_user_can_create_task(): void
    {
        $user = User::factory()->create();
        
        $taskData = [
            'title' => 'New Task',
            'description' => 'Task description',
            'status' => 'To Do',
            'due_date' => now()->addDays(5)->toDateString(),
        ];
        
        $response = $this->actingAs($user)->post('/tasks', $taskData);
        
        $response->assertRedirect();
        $this->assertDatabaseHas('tasks', [
            'title' => 'New Task',
            'user_id' => $user->id,
            'status' => 'To Do',
        ]);
    }

    /**
     * Test task validation rules.
     */
    public function test_task_validation(): void
    {
        $user = User::factory()->create();
        
        // Test required title
        $response = $this->actingAs($user)->post('/tasks', [
            'title' => '',
            'status' => 'To Do',
        ]);
        
        $response->assertSessionHasErrors('title');
        
        // Test invalid status
        $response = $this->actingAs($user)->post('/tasks', [
            'title' => 'Valid Title',
            'status' => 'Invalid Status',
        ]);
        
        $response->assertSessionHasErrors('status');
    }

    /**
     * Test users can only edit their own tasks.
     */
    public function test_task_edit_authorization(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        
        $task = Task::factory()->for($otherUser)->create();
        
        // User cannot edit other user's task
        $response = $this->actingAs($user)->get("/tasks/{$task->id}/edit");
        $response->assertStatus(403);
        
        // User can edit their own task
        $ownTask = Task::factory()->for($user)->create();
        $response = $this->actingAs($user)->get("/tasks/{$ownTask->id}/edit");
        $response->assertStatus(200);
    }

    /**
     * Test admin can manage all tasks.
     */
    public function test_admin_can_manage_all_tasks(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();
        
        $task = Task::factory()->for($user)->create();
        
        // Admin can edit any task
        $response = $this->actingAs($admin)->get("/tasks/{$task->id}/edit");
        $response->assertStatus(200);
        
        // Admin can update any task
        $response = $this->actingAs($admin)->put("/tasks/{$task->id}", [
            'title' => 'Updated by Admin',
            'status' => 'In Progress',
        ]);
        
        $response->assertRedirect();
        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Updated by Admin',
            'status' => 'In Progress',
        ]);
    }

    /**
     * Test deadline task detection.
     */
    public function test_deadline_task_detection(): void
    {
        $user = User::factory()->create();
        
        // Create task due in 2 days (should be deadline)
        $deadlineTask = Task::factory()->for($user)->create([
            'due_date' => now()->addDays(2)->toDateString(),
            'status' => 'To Do'
        ]);
        
        // Create task due in 5 days (should not be deadline)
        $normalTask = Task::factory()->for($user)->create([
            'due_date' => now()->addDays(5)->toDateString(),
            'status' => 'To Do'
        ]);
        
        $this->assertTrue($deadlineTask->is_deadline);
        $this->assertFalse($normalTask->is_deadline);
        
        // Test dashboard shows deadline tasks
        $response = $this->actingAs($user)->get('/dashboard');
        $response->assertInertia(fn ($page) => 
            $page->has('deadlineTasks', 1)
        );
    }

    /**
     * Test task deletion authorization.
     */
    public function test_task_deletion_authorization(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        
        $task = Task::factory()->for($otherUser)->create();
        
        // User cannot delete other user's task
        $response = $this->actingAs($user)->delete("/tasks/{$task->id}");
        $response->assertStatus(403);
        
        // User can delete their own task
        $ownTask = Task::factory()->for($user)->create();
        $response = $this->actingAs($user)->delete("/tasks/{$ownTask->id}");
        $response->assertRedirect();
        $this->assertDatabaseMissing('tasks', ['id' => $ownTask->id]);
    }
}