<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Task;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Build the base query for incomplete tasks
        $tasksQuery = Task::with('user')->incomplete();
        
        // If not admin, only show user's own tasks
        if (!$user->isAdmin()) {
            $tasksQuery->where('user_id', $user->id);
        }
        
        // Get incomplete tasks ordered by due date
        $incompleteTasks = $tasksQuery->orderBy('due_date', 'asc')
                                     ->orderBy('created_at', 'desc')
                                     ->get();
        
        // Get deadline tasks (due in 3 days or less)
        $deadlineTasks = $incompleteTasks->filter(function ($task) {
            return $task->is_deadline;
        });
        
        // Get statistics
        $stats = $this->getTaskStatistics($user);
        
        return Inertia::render('dashboard', [
            'incompleteTasks' => $incompleteTasks,
            'deadlineTasks' => $deadlineTasks,
            'stats' => $stats,
            'isAdmin' => $user->isAdmin(),
        ]);
    }
    
    /**
     * Get task statistics for the dashboard.
     *
     * @param \App\Models\User $user
     * @return array
     */
    protected function getTaskStatistics(User $user): array
    {
        $baseQuery = Task::query();
        
        // If not admin, only count user's own tasks
        if (!$user->isAdmin()) {
            $baseQuery->where('user_id', $user->id);
        }
        
        $totalTasks = (clone $baseQuery)->count();
        $todoTasks = (clone $baseQuery)->where('status', 'To Do')->count();
        $inProgressTasks = (clone $baseQuery)->where('status', 'In Progress')->count();
        $completedTasks = (clone $baseQuery)->where('status', 'Completed')->count();
        $overdueTasks = (clone $baseQuery)->whereNotNull('due_date')
                                         ->where('due_date', '<', Carbon::now()->toDateString())
                                         ->whereIn('status', ['To Do', 'In Progress'])
                                         ->count();
        
        $stats = [
            'total' => $totalTasks,
            'todo' => $todoTasks,
            'in_progress' => $inProgressTasks,
            'completed' => $completedTasks,
            'overdue' => $overdueTasks,
        ];
        
        // For admins, also get user count
        if ($user->isAdmin()) {
            $stats['total_users'] = User::count();
            $stats['active_users'] = User::whereHas('tasks', function ($query) {
                $query->where('created_at', '>=', Carbon::now()->subDays(30));
            })->count();
        }
        
        return $stats;
    }
}