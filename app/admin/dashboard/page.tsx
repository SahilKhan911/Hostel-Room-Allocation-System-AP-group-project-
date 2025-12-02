"use client";

import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, CheckCircle2, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const occupancyData = [
    { name: "Block A", occupied: 85, available: 15 },
    { name: "Block B", occupied: 72, available: 28 },
    { name: "Block C", occupied: 90, available: 10 },
    { name: "Block D", occupied: 65, available: 35 },
];

const applicationData = [
    { name: "Approved", value: 245, color: "#188038" },
    { name: "Pending", value: 67, color: "#F9AB00" },
    { name: "Rejected", value: 23, color: "#D93025" },
];

export default function AdminDashboard() {
    return (
        <div className="min-h-screen bg-background">
            <Topbar userName="Admin User" userEmail="admin@hostel.edu" />
            <Sidebar userType="admin" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-medium text-foreground">Dashboard Overview</h1>
                    <p className="mt-1 text-muted-foreground">
                        Monitor hostel operations and student applications
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="mb-8 grid gap-6 md:grid-cols-4">
                    <StatCard
                        title="Total Students"
                        value="335"
                        icon={Users}
                        trend={{ value: "12% from last month", isPositive: true }}
                    />
                    <StatCard
                        title="Rooms Occupied"
                        value="312"
                        icon={Building2}
                        description="Out of 400 total rooms"
                    />
                    <StatCard
                        title="Rooms Available"
                        value="88"
                        icon={CheckCircle2}
                        description="22% vacancy"
                    />
                    <StatCard
                        title="Pending Approvals"
                        value="67"
                        icon={Clock}
                        description="Requires action"
                    />
                </div>

                {/* Charts Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Occupancy Chart */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Room Occupancy by Block</CardTitle>
                            <CardDescription>Current occupancy status across all blocks</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={occupancyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E6E8EC" />
                                    <XAxis dataKey="name" stroke="#5F6368" />
                                    <YAxis stroke="#5F6368" />
                                    <Tooltip />
                                    <Bar dataKey="occupied" fill="#1A73E8" radius={[8, 8, 0, 0]} />
                                    <Bar dataKey="available" fill="#E8F0FE" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Application Status Chart */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Application Status</CardTitle>
                            <CardDescription>Distribution of application statuses</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={applicationData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {applicationData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest updates and actions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { student: "Sahil Khan", action: "submitted application", time: "2 hours ago" },
                                { student: "Priya Sharma", action: "uploaded documents", time: "4 hours ago" },
                                { student: "Rahul Verma", action: "completed payment", time: "6 hours ago" },
                                { student: "Ananya Singh", action: "requested room change", time: "1 day ago" },
                            ].map((activity, index) => (
                                <div key={index} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-medium">{activity.student}</p>
                                        <p className="text-sm text-muted-foreground">{activity.action}</p>
                                    </div>
                                    <span className="text-sm text-muted-foreground">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
