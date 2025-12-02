"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Search, Eye, Download, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

const applications = [
    { id: 1, name: "Sahil Khan", roll: "2021CS001", program: "B.Tech CSE", status: "pending", date: "Nov 28, 2025", cgpa: 8.5 },
    { id: 2, name: "Priya Sharma", roll: "2021EC023", program: "B.Tech ECE", status: "approved", date: "Nov 27, 2025", cgpa: 9.1 },
    { id: 3, name: "Rahul Verma", roll: "2021ME045", program: "B.Tech ME", status: "pending", date: "Nov 26, 2025", cgpa: 7.8 },
    { id: 4, name: "Ananya Singh", roll: "2021CE012", program: "B.Tech CE", status: "approved", date: "Nov 25, 2025", cgpa: 8.9 },
    { id: 5, name: "Arjun Patel", roll: "2021EE034", program: "B.Tech EE", status: "rejected", date: "Nov 24, 2025", cgpa: 6.5 },
    { id: 6, name: "Neha Gupta", roll: "2021CS056", program: "B.Tech CSE", status: "pending", date: "Nov 23, 2025", cgpa: 8.2 },
];

const filterOptions = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
];

export default function AdminApplications() {
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredApplications = applications.filter((app) => {
        const matchesFilter = filter === "all" || app.status === filter;
        const matchesSearch =
            app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.roll.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-background">
            <Topbar userName="Admin User" userEmail="admin@hostel.edu" />
            <Sidebar userType="admin" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-medium text-foreground">Student Applications</h1>
                    <p className="mt-1 text-muted-foreground">
                        Review and manage hostel applications
                    </p>
                </div>

                {/* Filters and Search */}
                <Card className="mb-6">
                    <CardContent className="p-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            {/* Filter Chips */}
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => setFilter(option.value)}
                                        className={cn(
                                            "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                                            filter === option.value
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                        )}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>

                            {/* Search and Actions */}
                            <div className="flex gap-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        placeholder="Search by name or roll..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9 w-64"
                                    />
                                </div>
                                <Button variant="outline" size="icon">
                                    <Download className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Applications Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Applications ({filteredApplications.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Roll Number</TableHead>
                                    <TableHead>Program</TableHead>
                                    <TableHead>CGPA</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredApplications.map((app) => (
                                    <TableRow key={app.id}>
                                        <TableCell className="font-medium">{app.name}</TableCell>
                                        <TableCell>{app.roll}</TableCell>
                                        <TableCell>{app.program}</TableCell>
                                        <TableCell>{app.cgpa}</TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                variant={
                                                    app.status === "approved"
                                                        ? "success"
                                                        : app.status === "pending"
                                                            ? "pending"
                                                            : "error"
                                                }
                                            />
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{app.date}</TableCell>
                                        <TableCell className="text-right">
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" size="sm">
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        View
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl">
                                                    <DialogHeader>
                                                        <DialogTitle>Application Details</DialogTitle>
                                                        <DialogDescription>
                                                            Review student application and take action
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="space-y-4">
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <p className="text-sm font-medium text-muted-foreground">Student Name</p>
                                                                <p className="text-base font-medium">{app.name}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-muted-foreground">Roll Number</p>
                                                                <p className="text-base font-medium">{app.roll}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-muted-foreground">Program</p>
                                                                <p className="text-base font-medium">{app.program}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-muted-foreground">CGPA</p>
                                                                <p className="text-base font-medium">{app.cgpa}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 pt-4">
                                                            <Button className="flex-1">Approve</Button>
                                                            <Button variant="destructive" className="flex-1">Reject</Button>
                                                        </div>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
