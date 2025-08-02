import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link, router } from '@inertiajs/react';
import { 
    Calendar, 
    CheckCircle, 
    Circle, 
    PlayCircle,
    Plus,
    Edit,
    Trash2,
    User,
    Filter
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

interface User {
    id: number;
    name: string;
    email: string;
}

interface PaginatedTasks {
    data: Task[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Props {
    tasks: PaginatedTasks;
    users: User[];
    filters: {
        status?: string;
        user_id?: string;
    };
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

export default function TasksIndex({ tasks, users, filters, isAdmin }: Props) {
    const formatDate = (dateString: string | null) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString();
    };

    const handleStatusFilter = (status: string) => {
        router.get('/tasks', { 
            ...filters, 
            status: status === 'all' ? '' : status 
        }, { 
            preserveState: true 
        });
    };

    const handleUserFilter = (userId: string) => {
        router.get('/tasks', { 
            ...filters, 
            user_id: userId === 'all' ? '' : userId 
        }, { 
            preserveState: true 
        });
    };

    const handleDelete = (taskId: number) => {
        if (confirm('Are you sure you want to delete this task?')) {
            router.delete(`/tasks/${taskId}`, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AppShell>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">📋 All Tasks</h1>
                        <p className="text-muted-foreground">
                            {isAdmin ? 'Manage tasks across your organization' : 'Manage your personal tasks'}
                        </p>
                    </div>
                    <Link href="/tasks/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            New Task
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center text-lg">
                            <Filter className="h-5 w-5 mr-2" />
                            Filters
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1">
                                <label className="text-sm font-medium mb-2 block">Status</label>
                                <Select value={filters.status || 'all'} onValueChange={handleStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All statuses" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Statuses</SelectItem>
                                        <SelectItem value="To Do">To Do</SelectItem>
                                        <SelectItem value="In Progress">In Progress</SelectItem>
                                        <SelectItem value="Completed">Completed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            
                            {isAdmin && users.length > 0 && (
                                <div className="flex-1">
                                    <label className="text-sm font-medium mb-2 block">User</label>
                                    <Select value={filters.user_id || 'all'} onValueChange={handleUserFilter}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="All users" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Users</SelectItem>
                                            {users.map(user => (
                                                <SelectItem key={user.id} value={user.id.toString()}>
                                                    {user.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Tasks List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>
                                Tasks ({tasks.total} total)
                            </span>
                            {(filters.status || filters.user_id) && (
                                <Link href="/tasks">
                                    <Button variant="outline" size="sm">
                                        Clear Filters
                                    </Button>
                                </Link>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {tasks.data.length === 0 ? (
                            <div className="text-center py-12">
                                <Circle className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
                                <p className="text-gray-500 mb-4">
                                    {(filters.status || filters.user_id) 
                                        ? 'Try adjusting your filters or create a new task.'
                                        : 'Get started by creating your first task.'
                                    }
                                </p>
                                <Link href="/tasks/create">
                                    <Button>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Create Task
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {tasks.data.map(task => (
                                    <div key={task.id} className={`border rounded-lg p-4 ${task.is_deadline && task.status !== 'Completed' ? 'border-red-200 bg-red-50' : 'hover:bg-gray-50'}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-3 mb-2">
                                                    {getStatusIcon(task.status)}
                                                    <Link 
                                                        href={`/tasks/${task.id}`}
                                                        className="text-lg font-medium hover:underline"
                                                    >
                                                        {task.title}
                                                    </Link>
                                                    {task.is_deadline && task.status !== 'Completed' && (
                                                        <Badge variant="destructive" className="text-xs">
                                                            DEADLINE
                                                        </Badge>
                                                    )}
                                                </div>
                                                
                                                {task.description && (
                                                    <p className="text-gray-600 mb-3 line-clamp-2">
                                                        {task.description}
                                                    </p>
                                                )}
                                                
                                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                                    {isAdmin && (
                                                        <div className="flex items-center">
                                                            <User className="h-4 w-4 mr-1" />
                                                            {task.user.name}
                                                        </div>
                                                    )}
                                                    {task.due_date && (
                                                        <div className="flex items-center">
                                                            <Calendar className="h-4 w-4 mr-1" />
                                                            Due: {formatDate(task.due_date)}
                                                        </div>
                                                    )}
                                                    <div>
                                                        Created: {formatDate(task.created_at)}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center space-x-3 ml-4">
                                                <Badge className={getStatusColor(task.status)}>
                                                    {task.status}
                                                </Badge>
                                                
                                                <div className="flex items-center space-x-1">
                                                    <Link href={`/tasks/${task.id}/edit`}>
                                                        <Button variant="outline" size="sm">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button 
                                                        variant="outline" 
                                                        size="sm"
                                                        onClick={() => handleDelete(task.id)}
                                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        {/* Pagination */}
                        {tasks.last_page > 1 && (
                            <div className="flex items-center justify-between mt-6 pt-4 border-t">
                                <div className="text-sm text-gray-500">
                                    Showing {((tasks.current_page - 1) * tasks.per_page) + 1} to {Math.min(tasks.current_page * tasks.per_page, tasks.total)} of {tasks.total} results
                                </div>
                                <div className="flex items-center space-x-2">
                                    {tasks.links.map((link, index) => {
                                        if (!link.url) {
                                            return (
                                                <Button key={index} variant="outline" size="sm" disabled>
                                                    <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                                </Button>
                                            );
                                        }
                                        
                                        return (
                                            <Button
                                                key={index}
                                                variant={link.active ? "default" : "outline"}
                                                size="sm"
                                                onClick={() => link.url && router.get(link.url)}
                                            >
                                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                            </Button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}