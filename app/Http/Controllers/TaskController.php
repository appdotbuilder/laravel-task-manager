<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Build the base query
        $query = Task::with('user');
        
        // If not admin, only show user's own tasks
        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }
        
        // Apply filters
        if ($request->has('status') && $request->status !== '') {
            $query->where('status', $request->status);
        }
        
        if ($request->has('user_id') && $request->user_id !== '' && $user->isAdmin()) {
            $query->where('user_id', $request->user_id);
        }
        
        // Order by due date and created date
        $tasks = $query->orderBy('due_date', 'asc')
                      ->orderBy('created_at', 'desc')
                      ->paginate(15);
        
        // Get users for admin filter dropdown
        $users = $user->isAdmin() ? User::orderBy('name')->get() : collect();
        
        return Inertia::render('tasks/index', [
            'tasks' => $tasks,
            'users' => $users,
            'filters' => $request->only(['status', 'user_id']),
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $user = $request->user();
        $users = $user->isAdmin() ? User::orderBy('name')->get() : collect();
        
        return Inertia::render('tasks/create', [
            'users' => $users,
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request)
    {
        $data = $request->validated();
        
        // If not admin or no user_id specified, assign to current user
        if (!$request->user()->isAdmin() || !isset($data['user_id'])) {
            $data['user_id'] = $request->user()->id;
        }
        
        $task = Task::create($data);

        return redirect()->route('tasks.show', $task)
            ->with('success', 'Task created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Task $task)
    {
        $user = $request->user();
        
        // Check if user can view this task
        if (!$user->isAdmin() && $task->user_id !== $user->id) {
            abort(403, 'You can only view your own tasks.');
        }
        
        $task->load('user');
        
        return Inertia::render('tasks/show', [
            'task' => $task,
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Task $task)
    {
        $user = $request->user();
        
        // Check if user can edit this task
        if (!$user->isAdmin() && $task->user_id !== $user->id) {
            abort(403, 'You can only edit your own tasks.');
        }
        
        $users = $user->isAdmin() ? User::orderBy('name')->get() : collect();
        
        return Inertia::render('tasks/edit', [
            'task' => $task,
            'users' => $users,
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Task $task)
    {
        $user = $request->user();
        
        // Check if user can update this task
        if (!$user->isAdmin() && $task->user_id !== $user->id) {
            abort(403, 'You can only update your own tasks.');
        }
        
        $data = $request->validated();
        
        // If not admin, don't allow changing user_id
        if (!$user->isAdmin()) {
            unset($data['user_id']);
        }
        
        $task->update($data);

        return redirect()->route('tasks.show', $task)
            ->with('success', 'Task updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Task $task)
    {
        $user = $request->user();
        
        // Check if user can delete this task
        if (!$user->isAdmin() && $task->user_id !== $user->id) {
            abort(403, 'You can only delete your own tasks.');
        }
        
        $task->delete();

        return redirect()->route('tasks.index')
            ->with('success', 'Task deleted successfully.');
    }
}