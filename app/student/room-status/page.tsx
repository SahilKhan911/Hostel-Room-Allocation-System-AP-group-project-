import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Building2, Bed, Users, MapPin } from "lucide-react";

export default function StudentRoomStatus() {
    // Mock data - in real app, this would come from API
    const roomData = {
        allocated: true,
        roomNumber: "A-101",
        block: "A",
        floor: 1,
        bedNumber: "1",
        roomType: "Single AC",
        roommates: [] as string[], // Empty for single room
    };

    return (
        <div className="min-h-screen bg-background">
            <Topbar />
            <Sidebar userType="student" />

            <main className="ml-64 mt-16 p-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-medium text-foreground">Room Status</h1>
                    <p className="mt-1 text-muted-foreground">
                        View your allocated room details
                    </p>
                </div>

                {roomData.allocated ? (
                    <div className="space-y-6">
                        {/* Room Details Card */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Room {roomData.roomNumber}</CardTitle>
                                        <CardDescription>{roomData.roomType}</CardDescription>
                                    </div>
                                    <StatusBadge status="Allocated" variant="success" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                                            <Building2 className="h-6 w-6 text-accent-foreground" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Block</p>
                                            <p className="text-lg font-medium">{roomData.block}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                                            <MapPin className="h-6 w-6 text-accent-foreground" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Floor</p>
                                            <p className="text-lg font-medium">{roomData.floor}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                                            <Bed className="h-6 w-6 text-accent-foreground" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Bed Number</p>
                                            <p className="text-lg font-medium">{roomData.bedNumber}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                                            <Users className="h-6 w-6 text-accent-foreground" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Roommates</p>
                                            <p className="text-lg font-medium">
                                                {roomData.roommates.length || "None"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Roommates Card */}
                        {roomData.roommates.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Roommates</CardTitle>
                                    <CardDescription>People sharing your room</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {roomData.roommates.map((roommate, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-4 rounded-lg border border-border p-4"
                                            >
                                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-medium text-accent-foreground">
                                                    {roommate.split(" ").map((n) => n[0]).join("")}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{roommate}</p>
                                                    <p className="text-sm text-muted-foreground">B.Tech CSE</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Facilities Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Room Facilities</CardTitle>
                                <CardDescription>Available amenities in your room</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 md:grid-cols-2">
                                    {[
                                        "Air Conditioning",
                                        "Study Table & Chair",
                                        "Wardrobe",
                                        "Bed with Mattress",
                                        "Wi-Fi Access",
                                        "Attached Bathroom",
                                    ].map((facility, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10">
                                                <svg
                                                    className="h-5 w-5 text-success"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                            </div>
                                            <span className="text-sm">{facility}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                ) : (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16">
                            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                                <Building2 className="h-10 w-10 text-muted-foreground" />
                            </div>
                            <h3 className="mb-2 text-xl font-medium">No Room Allocated</h3>
                            <p className="mb-6 text-center text-muted-foreground">
                                You don't have a room allocated yet. Please wait for your application to be processed.
                            </p>
                        </CardContent>
                    </Card>
                )}
            </main>
        </div>
    );
}
