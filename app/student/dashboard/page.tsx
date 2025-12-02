import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { FileText, Home, CreditCard, Upload, CheckCircle2, Clock, Circle } from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
    return (
        <div className="min-h-screen bg-background">
            <Topbar />
            <Sidebar userType="student" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-medium text-foreground">Welcome back, Sahil</h1>
                    <p className="mt-1 text-muted-foreground">
                        Here's what's happening with your hostel application
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="mb-8 grid gap-6 md:grid-cols-3">
                    <StatCard
                        title="Application Status"
                        value="Pending Review"
                        icon={FileText}
                        description="Submitted on Nov 28, 2025"
                    />
                    <StatCard
                        title="Documents"
                        value="4/4"
                        icon={Upload}
                        description="All documents verified"
                    />
                    <StatCard
                        title="Payment Status"
                        value="Not Required"
                        icon={CreditCard}
                        description="After room allocation"
                    />
                </div>

                {/* Application Progress */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Application Progress</CardTitle>
                        <CardDescription>Track your hostel application status</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <div className="mb-2 flex items-center justify-between text-sm">
                                <span className="font-medium">Application Review</span>
                                <span className="text-muted-foreground">Step 2 of 4</span>
                            </div>
                            <Progress value={50} className="h-2" />
                        </div>

                        <div className="space-y-4">
                            {/* Step 1 - Completed */}
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-success">
                                    <CheckCircle2 className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">Application Submitted</p>
                                    <p className="text-sm text-muted-foreground">Nov 28, 2025 at 10:30 AM</p>
                                </div>
                            </div>

                            {/* Step 2 - In Progress */}
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-warning">
                                    <Clock className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">Under Review</p>
                                    <p className="text-sm text-muted-foreground">
                                        Your application is being reviewed by the warden
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 - Pending */}
                            <div className="flex gap-4 opacity-50">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-muted">
                                    <Circle className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">Room Allocation</p>
                                    <p className="text-sm text-muted-foreground">Pending approval</p>
                                </div>
                            </div>

                            {/* Step 4 - Pending */}
                            <div className="flex gap-4 opacity-50">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-muted">
                                    <Circle className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">Confirmation</p>
                                    <p className="text-sm text-muted-foreground">Final step</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                            <Button asChild className="h-auto flex-col gap-2 py-4">
                                <Link href="/student/application">
                                    <FileText className="h-6 w-6" />
                                    <span>New Application</span>
                                </Link>
                            </Button>
                            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
                                <Upload className="h-6 w-6" />
                                <span>Upload Documents</span>
                            </Button>
                            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
                                <CreditCard className="h-6 w-6" />
                                <span>View Receipt</span>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
