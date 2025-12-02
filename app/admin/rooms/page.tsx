"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Building2, Users, Bed } from "lucide-react";
import { cn } from "@/lib/utils";

const rooms = [
    { id: 1, number: "A-101", block: "A", floor: 1, type: "Single AC", capacity: 1, occupied: 1, students: ["Sahil Khan"] },
    { id: 2, number: "A-102", block: "A", floor: 1, type: "Double AC", capacity: 2, occupied: 2, students: ["Priya Sharma", "Ananya Singh"] },
    { id: 3, number: "A-103", block: "A", floor: 1, type: "Single Non-AC", capacity: 1, occupied: 0, students: [] },
    { id: 4, number: "A-104", block: "A", floor: 1, type: "Double Non-AC", capacity: 2, occupied: 1, students: ["Rahul Verma"] },
    { id: 5, number: "B-201", block: "B", floor: 2, type: "Single AC", capacity: 1, occupied: 1, students: ["Arjun Patel"] },
    { id: 6, number: "B-202", block: "B", floor: 2, type: "Double AC", capacity: 2, occupied: 0, students: [] },
    { id: 7, number: "B-203", block: "B", floor: 2, type: "Single Non-AC", capacity: 1, occupied: 1, students: ["Neha Gupta"] },
    { id: 8, number: "B-204", block: "B", floor: 2, type: "Double Non-AC", capacity: 2, occupied: 2, students: ["Amit Kumar", "Ravi Singh"] },
];

export default function AdminRooms() {
    const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleRoomClick = (room: typeof rooms[0]) => {
        setSelectedRoom(room);
        setIsDialogOpen(true);
    };

    const getAvailabilityColor = (occupied: number, capacity: number) => {
        if (occupied === 0) return "success";
        if (occupied < capacity) return "warning";
        return "error";
    };

    return (
        <div className="min-h-screen bg-background">
            <Topbar userName="Admin User" userEmail="admin@hostel.edu" />
            <Sidebar userType="admin" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-medium text-foreground">Room Management</h1>
                    <p className="mt-1 text-muted-foreground">
                        View and manage room allocations across all blocks
                    </p>
                </div>

                {/* Summary Stats */}
                <div className="mb-6 grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                                    <Building2 className="h-6 w-6 text-accent-foreground" />
                                </div>
                                <div>
                                    <p className="text-2xl font-medium">400</p>
                                    <p className="text-sm text-muted-foreground">Total Rooms</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F4EA]">
                                    <Bed className="h-6 w-6 text-[#188038]" />
                                </div>
                                <div>
                                    <p className="text-2xl font-medium">88</p>
                                    <p className="text-sm text-muted-foreground">Available</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E8F0FE]">
                                    <Users className="h-6 w-6 text-[#1A73E8]" />
                                </div>
                                <div>
                                    <p className="text-2xl font-medium">312</p>
                                    <p className="text-sm text-muted-foreground">Occupied</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FEF7E0]">
                                    <Building2 className="h-6 w-6 text-[#F9AB00]" />
                                </div>
                                <div>
                                    <p className="text-2xl font-medium">22%</p>
                                    <p className="text-sm text-muted-foreground">Vacancy Rate</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Room Grid */}
                <Card>
                    <CardHeader>
                        <CardTitle>All Rooms</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-4">
                            {rooms.map((room) => {
                                const availabilityVariant = getAvailabilityColor(room.occupied, room.capacity);
                                const availabilityText =
                                    room.occupied === 0
                                        ? "Available"
                                        : room.occupied < room.capacity
                                            ? "Partially Occupied"
                                            : "Full";

                                return (
                                    <button
                                        key={room.id}
                                        onClick={() => handleRoomClick(room)}
                                        className="group rounded-lg border border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-md"
                                    >
                                        <div className="mb-3 flex items-start justify-between">
                                            <div>
                                                <h4 className="font-medium text-foreground">{room.number}</h4>
                                                <p className="text-sm text-muted-foreground">{room.type}</p>
                                            </div>
                                            <StatusBadge status={availabilityText} variant={availabilityVariant} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Users className="h-4 w-4" />
                                                <span>
                                                    {room.occupied}/{room.capacity} Occupied
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Building2 className="h-4 w-4" />
                                                <span>Floor {room.floor}, Block {room.block}</span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Room Details Dialog */}
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Room {selectedRoom?.number}</DialogTitle>
                            <DialogDescription>
                                {selectedRoom?.type} - Floor {selectedRoom?.floor}, Block {selectedRoom?.block}
                            </DialogDescription>
                        </DialogHeader>
                        {selectedRoom && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Capacity</p>
                                        <p className="text-lg font-medium">{selectedRoom.capacity}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Occupied</p>
                                        <p className="text-lg font-medium">{selectedRoom.occupied}</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="mb-2 text-sm font-medium text-muted-foreground">Current Occupants</p>
                                    {selectedRoom.students.length > 0 ? (
                                        <div className="space-y-2">
                                            {selectedRoom.students.map((student, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between rounded-lg border border-border p-3"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-foreground">
                                                            {student.split(" ").map((n) => n[0]).join("")}
                                                        </div>
                                                        <span className="font-medium">{student}</span>
                                                    </div>
                                                    <Button variant="outline" size="sm">
                                                        View Profile
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-muted-foreground">No students allocated</p>
                                    )}
                                </div>

                                {selectedRoom.occupied < selectedRoom.capacity && (
                                    <Button className="w-full">Allocate Student</Button>
                                )}
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            </main>
        </div>
    );
}
