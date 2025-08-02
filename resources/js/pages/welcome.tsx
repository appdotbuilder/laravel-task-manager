import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    CheckCircle, 
    Clock, 
    Users, 
    Shield,
    AlertCircle,
    ArrowRight,
    Star
} from 'lucide-react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <nav className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="bg-blue-600 text-white p-2 rounded-lg">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold text-gray-900">TaskFlow</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/login">
                                <Button variant="ghost">Sign In</Button>
                            </Link>
                            <Link href="/register">
                                <Button>Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center">
                    <div className="flex justify-center mb-6">
                        <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium">
                            ✨ Multi-User Task Management Platform
                        </Badge>
                    </div>
                    
                    <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
                        📋 Streamline Your
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent block">
                            Task Management
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        A powerful Laravel-based task management application with role-based access control. 
                        Perfect for teams and individuals who want to stay organized and productive.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register">
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                                Start Managing Tasks
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/login">
                            <Button size="lg" variant="outline">
                                Sign In to Continue
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        🚀 Everything You Need to Stay Organized
                    </h2>
                    <p className="text-lg text-gray-600">
                        Built with modern web technologies for maximum productivity
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* Task Management */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <CheckCircle className="h-6 w-6 text-blue-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                📝 Smart Task Management
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Create, edit, and organize tasks with three status levels: To Do, In Progress, and Completed. 
                                Set due dates and track progress effortlessly.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Deadline Tracking */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                                <AlertCircle className="h-6 w-6 text-red-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                ⏰ Deadline Alerts
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Never miss a deadline again! Tasks due in 3 days or less are prominently marked 
                                with visual indicators and priority highlighting.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Role-Based Access */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <Shield className="h-6 w-6 text-purple-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                🔐 Role-Based Security
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Secure multi-user environment with Admin and User roles. Admins can manage all tasks 
                                and users, while Users can only access their own tasks.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Dashboard */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <Clock className="h-6 w-6 text-green-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                📊 Intelligent Dashboard
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Get instant insights with a comprehensive dashboard showing incomplete tasks, 
                                deadline alerts, and progress statistics at a glance.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Team Collaboration */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                                <Users className="h-6 w-6 text-yellow-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                👥 Team Collaboration
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Perfect for teams of any size. Administrators can oversee all team tasks 
                                and manage user accounts while maintaining individual privacy.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Modern Tech */}
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20 hover:shadow-lg transition-all">
                        <CardHeader>
                            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <Star className="h-6 w-6 text-indigo-600" />
                            </div>
                            <CardTitle className="flex items-center">
                                ⚡ Modern Technology
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">
                                Built with Laravel 11, React, TypeScript, and Inertia.js for a fast, 
                                responsive, and maintainable application experience.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Demo Accounts */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <Card className="bg-white/60 backdrop-blur-sm border-white/20">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">🎯 Try It Out - Demo Accounts</CardTitle>
                        <p className="text-gray-600">
                            Experience the full functionality with our pre-configured demo accounts
                        </p>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                                <div className="flex items-center mb-3">
                                    <Shield className="h-5 w-5 text-blue-600 mr-2" />
                                    <h3 className="font-semibold text-blue-800">Admin Account</h3>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Email:</strong> admin@example.com</p>
                                    <p><strong>Password:</strong> password</p>
                                    <p className="text-blue-700">
                                        ✅ Manage all tasks across users<br/>
                                        ✅ Create and manage user accounts<br/>
                                        ✅ Full system overview and statistics
                                    </p>
                                </div>
                            </div>
                            
                            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                                <div className="flex items-center mb-3">
                                    <Users className="h-5 w-5 text-green-600 mr-2" />
                                    <h3 className="font-semibold text-green-800">Regular User</h3>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Email:</strong> test@example.com</p>
                                    <p><strong>Password:</strong> password</p>
                                    <p className="text-green-700">
                                        ✅ Manage personal tasks only<br/>
                                        ✅ Create, edit, and track progress<br/>
                                        ✅ Personal dashboard and statistics
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* CTA Section */}
            <div className="bg-white/80 backdrop-blur-sm border-t border-white/20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Ready to Get Organized? 🎯
                    </h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Join thousands of users who have streamlined their task management workflow
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register">
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                                Create Your Account
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/login">
                            <Button size="lg" variant="outline">
                                Try Demo Account
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center">
                        <div className="flex items-center justify-center space-x-2 mb-4">
                            <div className="bg-blue-600 text-white p-2 rounded-lg">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold">TaskFlow</span>
                        </div>
                        <p className="text-gray-400">
                            Built with Laravel 11, React, and TypeScript • © 2024 TaskFlow
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}