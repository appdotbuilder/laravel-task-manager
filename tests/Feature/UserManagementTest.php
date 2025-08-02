<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test only admins can access user management.
     */
    public function test_only_admins_can_access_user_management(): void
    {
        $user = User::factory()->create();
        $admin = User::factory()->admin()->create();
        
        // Regular user cannot access user management
        $response = $this->actingAs($user)->get('/users');
        $response->assertStatus(403);
        
        // Admin can access user management
        $response = $this->actingAs($admin)->get('/users');
        $response->assertStatus(200);
    }

    /**
     * Test admin can create new users.
     */
    public function test_admin_can_create_users(): void
    {
        $admin = User::factory()->admin()->create();
        
        $userData = [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'role' => 'user',
        ];
        
        $response = $this->actingAs($admin)->post('/users', $userData);
        
        $response->assertRedirect();
        $this->assertDatabaseHas('users', [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'role' => 'user',
        ]);
    }

    /**
     * Test user creation validation.
     */
    public function test_user_creation_validation(): void
    {
        $admin = User::factory()->admin()->create();
        $existingUser = User::factory()->create(['email' => 'existing@example.com']);
        
        // Test required fields
        $response = $this->actingAs($admin)->post('/users', []);
        $response->assertSessionHasErrors(['name', 'email', 'password', 'role']);
        
        // Test unique email
        $response = $this->actingAs($admin)->post('/users', [
            'name' => 'Test User',
            'email' => 'existing@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'role' => 'user',
        ]);
        $response->assertSessionHasErrors('email');
        
        // Test password confirmation
        $response = $this->actingAs($admin)->post('/users', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'different',
            'role' => 'user',
        ]);
        $response->assertSessionHasErrors('password');
    }

    /**
     * Test admin can update users.
     */
    public function test_admin_can_update_users(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create(['role' => 'user']);
        
        $updateData = [
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'role' => 'admin',
        ];
        
        $response = $this->actingAs($admin)->put("/users/{$user->id}", $updateData);
        
        $response->assertRedirect();
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'role' => 'admin',
        ]);
    }

    /**
     * Test admin cannot delete themselves.
     */
    public function test_admin_cannot_delete_themselves(): void
    {
        $admin = User::factory()->admin()->create();
        
        $response = $this->actingAs($admin)->delete("/users/{$admin->id}");
        
        $response->assertRedirect();
        $response->assertSessionHas('error');
        $this->assertDatabaseHas('users', ['id' => $admin->id]);
    }

    /**
     * Test admin can delete other users.
     */
    public function test_admin_can_delete_other_users(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();
        
        $response = $this->actingAs($admin)->delete("/users/{$user->id}");
        
        $response->assertRedirect();
        $this->assertDatabaseMissing('users', ['id' => $user->id]);
    }

    /**
     * Test regular users cannot perform user management actions.
     */
    public function test_regular_users_cannot_manage_users(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        
        // Cannot create users
        $response = $this->actingAs($user)->post('/users', [
            'name' => 'Test',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'role' => 'user',
        ]);
        $response->assertStatus(403);
        
        // Cannot update users
        $response = $this->actingAs($user)->put("/users/{$otherUser->id}", [
            'name' => 'Updated',
            'email' => 'updated@example.com',
            'role' => 'user',
        ]);
        $response->assertStatus(403);
        
        // Cannot delete users
        $response = $this->actingAs($user)->delete("/users/{$otherUser->id}");
        $response->assertStatus(403);
    }
}