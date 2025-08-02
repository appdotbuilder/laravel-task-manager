import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link, router } from '@inertiajs/react';
import { 
    ArrowLeft, 
    Edit, 
    Trash2, 
    Calendar, 
    User, 
    Clock,
    CheckCircle,
    Circle,
    PlayCircle,
    AlertCircle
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

interface Props {
    task: Task;
    isAdmin: boolean;
    [key: string]: unknown;
}

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'To Do':
            return <Circle className="h-5 w-5" />;
        case 'In Progress':
            return <PlayCircle className="h-5 w-5" />;
        case 'Completed':
            return <CheckCircle className="h-5 w-5" />;
        default:
            return <Circle className="h-5 w-5" />;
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

export default function ShowTask({ task }: Props) {
    const formatDate = (dateString: string | null) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
            router.delete(`/tasks/${task.id}`, {
                onSuccess: () => {
                    router.visit('/tasks');
                }
            });
        }
    };

    return (
        <AppShell>
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link href="/tasks">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold">📋 Task Details</h1>
                            <p className="text-muted-foreground">View and manage task information</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        <Link href={`/tasks/${task.id}/edit`}>
                            <Button variant="outline">
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                            </Button>
                        </Link>
                        <Button 
                            variant="outline" 
                            onClick={handleDelete}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </Button>
                    </div>
                </div>

                {/* Task Card */}
                <Card className={task.is_deadline && task.status !== 'Completed' ? 'border-red-200 bg-red-50' : ''}>
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                    {getStatusIcon(task.status)}
                                    <CardTitle className="text-2xl">{task.title}</CardTitle>
                                    {task.is_deadline && task.status !== 'Completed' && (
                                        <Badge variant="destructive" className="flex items-center">
                                            <AlertCircle className="h-3 w-3 mr-1" />
                                            DEADLINE
                                        </Badge>
                                    )}
                                </div>
                                <Badge className={`${getStatusColor(task.status)} text-sm px-3 py-1`}>
                                    {task.status}
                                </Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Description */}
                        {task.description && (
                            <div>
                                <h3 className="font-semibold mb-2">📄 Description</h3>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
                                </div>
                            </div>
                        )}

                        {/* Task Information */}
                        <div>
                            <h3 className="font-semibold mb-4">ℹ️ Task Information</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                {/* Assigned User */}
                                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <User className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium">Assigned to</p>
                                        <p className="text-gray-700">{task.user.name}</p>
                                        <p className="text-sm text-gray-500">{task.user.email}</p>
                                    </div>
                                </div>

                                {/* Due Date */}
                                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <Calendar className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium">Due Date</p>
                                        <p className={`${task.is_overdue && task.status !== 'Completed' ? 'text-red-600 font-medium' : 'text-gray-700'}`}>
                                            {task.due_date ? formatDate(task.due_date) : 'No due date set'}
                                        </p>
                                        {task.is_overdue && task.status !== 'Completed' && (
                                            <p className="text-sm text-red-500">Overdue</p>
                                        )}
                                        {task.is_deadline && !task.is_overdue && task.status !== 'Completed' && (
                                            <p className="text-sm text-orange-600">Due soon</p>
                                        )}
                                    </div>
                                </div>

                                {/* Created Date */}
                                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <Clock className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium">Created</p>
                                        <p className="text-gray-700">{formatDateTime(task.created_at)}</p>
                                    </div>
                                </div>

                                {/* Last Updated */}
                                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <Clock className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium">Last Updated</p>
                                        <p className="text-gray-700">{formatDateTime(task.updated_at)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Status History Simulation */}
                        <div>
                            <h3 className="font-semibold mb-4">📊 Status Progress</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                        ['To Do', 'In Progress', 'Completed'].includes(task.status) 
                                            ? 'bg-green-500 text-white' 
                                            : 'bg-gray-200'
                                    }`}>
                                        {['To Do', 'In Progress', 'Completed'].includes(task.status) && (
                                            <CheckCircle className="h-4 w-4" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">Created</p>
                                        <p className="text-sm text-gray-500">Task was created</p>
                                    </div>
                                    <p className="text-sm text-gray-500">{formatDate(task.created_at)}</p>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                        ['In Progress', 'Completed'].includes(task.status) 
                                            ? 'bg-blue-500 text-white' 
                                            : task.status === 'To Do' 
                                                ? 'bg-yellow-200' 
                                                : 'bg-gray-200'
                                    }`}>
                                        {['In Progress', 'Completed'].includes(task.status) ? (
                                            <CheckCircle className="h-4 w-4" />
                                        ) : task.status === 'To Do' ? (
                                            <Circle className="h-4 w-4 text-gray-600" />
                                        ) : null}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">In Progress</p>
                                        <p className="text-sm text-gray-500">
                                            {task.status === 'In Progress' ? 'Currently in progress' :
                                             task.status === 'Completed' ? 'Work was started' :
                                             'Pending start'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                        task.status === 'Completed' 
                                            ? 'bg-green-500 text-white' 
                                            : 'bg-gray-200'
                                    }`}>
                                        {task.status === 'Completed' && (
                                            <CheckCircle className="h-4 w-4" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">Completed</p>
                                        <p className="text-sm text-gray-500">
                                            {task.status === 'Completed' ? 'Task completed' : 'Not yet completed'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <Link href="/tasks">
                        <Button variant="outline">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Tasks
                        </Button>
                    </Link>
                    
                    <div className="flex items-center space-x-2">
                        <Link href={`/tasks/${task.id}/edit`}>
                            <Button>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Task
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}