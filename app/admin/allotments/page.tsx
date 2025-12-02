import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Download } from "lucide-react";

const allotments = [
    { id: 1, student: "Sahil Khan", roll: "2021CS001", room: "A-101", bed: "1", block: "A", floor: 1, status: "Confirmed" },
    { id: 2, student: "Priya Sharma", roll: "2021EC023", room: "A-102", bed: "1", block: "A", floor: 1, status: "Confirmed" },
    { id: 3, student: "Ananya Singh", roll: "2021CE012", room: "A-102", bed: "2", block: "A", floor: 1, status: "Confirmed" },
    { id: 4, student: "Arjun Patel", roll: "2021EE034", room: "B-201", bed: "1", block: "B", floor: 2, status: "Confirmed" },
    { id: 5, student: "Neha Gupta", roll: "2021CS056", room: "B-203", bed: "1", block: "B", floor: 2, status: "Confirmed" },
    { id: 6, student: "Rahul Verma", roll: "2021ME045", room: "A-104", bed: "1", block: "A", floor: 1, status: "Pending" },
];

export default function AdminAllotments() {
    return (
        <div className="min-h-screen bg-background">
            <Topbar userName="Admin User" userEmail="admin@hostel.edu" />
            <Sidebar userType="admin" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-medium text-foreground">Room Allotments</h1>
                        <p className="mt-1 text-muted-foreground">
                            View and export all room allocations
                        </p>
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Download CSV
                    </Button>
                </div>

                {/* Allotments Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>All Allotments ({allotments.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Roll Number</TableHead>
                                    <TableHead>Room Number</TableHead>
                                    <TableHead>Bed</TableHead>
                                    <TableHead>Block</TableHead>
                                    <TableHead>Floor</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {allotments.map((allotment) => (
                                    <TableRow key={allotment.id}>
                                        <TableCell className="font-medium">{allotment.student}</TableCell>
                                        <TableCell>{allotment.roll}</TableCell>
                                        <TableCell>{allotment.room}</TableCell>
                                        <TableCell>{allotment.bed}</TableCell>
                                        <TableCell>{allotment.block}</TableCell>
                                        <TableCell>{allotment.floor}</TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={allotment.status}
                                                variant={allotment.status === "Confirmed" ? "success" : "pending"}
                                            />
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
