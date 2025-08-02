import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';
import { 
    Calendar, 
    Clock, 
    Users, 
    CheckCircle, 
    Circle, 
    AlertCircle,
    Plus,
    PlayCircle,
    User
} from 'lucide-react';

interface Task {
    id: number;
    title: string;
    description: string | null;
    status: 'To Do' | 'In Progress' | 'Completed';
    due_date: string | null;
    is_deadline: boolean;
    is_overdue: boolean;
    user: {
        id: number;
        name: string;
        email: string;
    };
    created_at: string;
    updated_at: string;
}

interface Stats {
    total: number;
    todo: number;
    in_progress: number;
    completed: number;
    overdue: number;
    total_users?: number;
    active_users?: number;
}

interface Props {
    incompleteTasks: Task[];
    deadlineTasks: Task[];
    stats: Stats;
    isAdmin: boolean;
    [key: string]: unknown;
}

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'To Do':
            return <Circle className="h-4 w-4" />;
        case 'In Progress':
            return <PlayCircle className="h-4 w-4" />;
        case 'Completed':
            return <CheckCircle className="h-4 w-4" />;
        default:
            return <Circle className="h-4 w-4" />;
    }
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'To Do':
            return 'bg-gray-100 text-gray-800';
        case 'In Progress':
            return 'bg-blue-100 text-blue-800';
        case 'Completed':
            return 'bg-green-100 text-green-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

export default function Dashboard({ incompleteTasks, deadlineTasks, stats, isAdmin }: Props) {
    const formatDate = (dateString: string | null) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <AppShell>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">📋 Task Dashboard</h1>
                        <p className="text-muted-foreground">
                            {isAdmin ? 'Manage all tasks across your organization' : 'Stay on top of your tasks'}
                        </p>
                    </div>
                    <Link href="/tasks/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            New Task
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
                            <Circle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total}</div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">To Do</CardTitle>
                            <Circle className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.todo}</div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                            <PlayCircle className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.in_progress}</div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
                            <AlertCircle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Admin Stats */}
                {isAdmin && (stats.total_users !== undefined) && (
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.total_users}</div>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Active Users (30d)</CardTitle>
                                <User className="h-4 w-4 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.active_users}</div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Deadline Tasks Alert */}
                {deadlineTasks.length > 0 && (
                    <Card className="border-red-200 bg-red-50">
                        <CardHeader>
                            <CardTitle className="text-red-800 flex items-center">
                                <AlertCircle className="h-5 w-5 mr-2" />
                                ⚠️ Urgent Tasks - Due in 3 Days or Less
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {deadlineTasks.slice(0, 5).map(task => (
                                    <div key={task.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex items-center space-x-2">
                                                {getStatusIcon(task.status)}
                                                <Link 
                                                    href={`/tasks/${task.id}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {task.title}
                                                </Link>
                                            </div>
                                            {isAdmin && (
                                                <Badge variant="outline" className="text-xs">
                                                    {task.user.name}
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Badge className={getStatusColor(task.status)}>
                                                {task.status}
                                            </Badge>
                                            {task.due_date && (
                                                <Badge variant="destructive" className="flex items-center">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {formatDate(task.due_date)}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {deadlineTasks.length > 5 && (
                                    <div className="text-center pt-2">
                                        <Link href="/tasks?status=">
                                            <Button variant="outline" size="sm">
                                                View All {deadlineTasks.length} Deadline Tasks
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Recent Incomplete Tasks */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center">
                            <Clock className="h-5 w-5 mr-2" />
                            Recent Incomplete Tasks
                        </CardTitle>
                        <Link href="/tasks">
                            <Button variant="outline" size="sm">
                                View All Tasks
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {incompleteTasks.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
                                <p className="text-lg font-medium">All caught up!</p>
                                <p>You have no incomplete tasks.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {incompleteTasks.slice(0, 10).map(task => (
                                    <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex items-center space-x-2">
                                                {getStatusIcon(task.status)}
                                                <Link 
                                                    href={`/tasks/${task.id}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {task.title}
                                                </Link>
                                            </div>
                                            {isAdmin && (
                                                <Badge variant="outline" className="text-xs">
                                                    {task.user.name}
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Badge className={getStatusColor(task.status)}>
                                                {task.status}
                                            </Badge>
                                            {task.due_date && (
                                                <Badge 
                                                    variant={task.is_deadline ? "destructive" : "secondary"}
                                                    className="flex items-center"
                                                >
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {formatDate(task.due_date)}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {incompleteTasks.length > 10 && (
                                    <div className="text-center pt-2">
                                        <Link href="/tasks">
                                            <Button variant="outline" size="sm">
                                                View All {incompleteTasks.length} Incomplete Tasks
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Link href="/tasks/create">
                        <Card className="hover:bg-gray-50 cursor-pointer">
                            <CardContent className="flex items-center p-6">
                                <Plus className="h-8 w-8 text-blue-500 mr-4" />
                                <div>
                                    <h3 className="font-semibold">Create New Task</h3>
                                    <p className="text-sm text-muted-foreground">Add a new task to your list</p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                    
                    <Link href="/tasks">
                        <Card className="hover:bg-gray-50 cursor-pointer">
                            <CardContent className="flex items-center p-6">
                                <Circle className="h-8 w-8 text-green-500 mr-4" />
                                <div>
                                    <h3 className="font-semibold">View All Tasks</h3>
                                    <p className="text-sm text-muted-foreground">Manage your complete task list</p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                    
                    {isAdmin && (
                        <Link href="/users">
                            <Card className="hover:bg-gray-50 cursor-pointer">
                                <CardContent className="flex items-center p-6">
                                    <Users className="h-8 w-8 text-purple-500 mr-4" />
                                    <div>
                                        <h3 className="font-semibold">Manage Users</h3>
                                        <p className="text-sm text-muted-foreground">Administer user accounts</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    )}
                </div>
            </div>
        </AppShell>
    );
}