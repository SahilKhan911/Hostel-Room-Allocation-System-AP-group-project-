"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check, Upload as UploadIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
    { id: 1, name: "Personal Info" },
    { id: 2, name: "Academic Details" },
    { id: 3, name: "Room Preferences" },
    { id: 4, name: "Documents" },
];

const roomTypes = [
    { id: "single-ac", name: "Single AC", price: "₹8,000/semester", color: "bg-blue-100" },
    { id: "single-non-ac", name: "Single Non-AC", price: "₹5,000/semester", color: "bg-green-100" },
    { id: "double-ac", name: "Double AC", price: "₹6,000/semester", color: "bg-yellow-100" },
    { id: "double-non-ac", name: "Double Non-AC", price: "₹4,000/semester", color: "bg-red-100" },
];

export default function StudentApplication() {
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedRooms, setSelectedRooms] = useState<string[]>([]);

    const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

    const toggleRoomSelection = (roomId: string) => {
        if (selectedRooms.includes(roomId)) {
            setSelectedRooms(selectedRooms.filter((id) => id !== roomId));
        } else if (selectedRooms.length < 3) {
            setSelectedRooms([...selectedRooms, roomId]);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Topbar />
            <Sidebar userType="student" />

            <main className="ml-64 mt-16 p-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/student/dashboard"
                        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-medium text-foreground">Hostel Application</h1>
                    <p className="mt-1 text-muted-foreground">
                        Complete all steps to submit your application
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="mb-4 flex items-center justify-between">
                        {steps.map((step, index) => (
                            <div key={step.id} className="flex flex-1 items-center">
                                <div className="flex flex-col items-center">
                                    <div
                                        className={cn(
                                            "flex h-10 w-10 items-center justify-center rounded-full border-2 font-medium transition-colors",
                                            currentStep > step.id
                                                ? "border-success bg-success text-white"
                                                : currentStep === step.id
                                                    ? "border-primary bg-primary text-white"
                                                    : "border-border bg-card text-muted-foreground"
                                        )}
                                    >
                                        {currentStep > step.id ? (
                                            <Check className="h-5 w-5" />
                                        ) : (
                                            step.id
                                        )}
                                    </div>
                                    <span
                                        className={cn(
                                            "mt-2 text-sm",
                                            currentStep === step.id
                                                ? "font-medium text-primary"
                                                : "text-muted-foreground"
                                        )}
                                    >
                                        {step.name}
                                    </span>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className="mx-4 h-0.5 flex-1 bg-border" />
                                )}
                            </div>
                        ))}
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                {/* Form Card */}
                <Card className="max-w-4xl">
                    <CardContent className="p-8">
                        {/* Step 1: Personal Information */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium">Personal Information</h3>
                                    <p className="text-sm text-muted-foreground">Enter your basic details</p>
                                </div>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" placeholder="Enter first name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" placeholder="Enter last name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" type="email" placeholder="you@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="dob">Date of Birth</Label>
                                        <Input id="dob" type="date" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="gender">Gender</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select gender" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="male">Male</SelectItem>
                                                <SelectItem value="female">Female</SelectItem>
                                                <SelectItem value="other">Other</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Permanent Address</Label>
                                    <textarea
                                        id="address"
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        placeholder="Enter your complete address"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Academic Details */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium">Academic Details</h3>
                                    <p className="text-sm text-muted-foreground">Provide your academic information</p>
                                </div>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="studentId">Student ID</Label>
                                        <Input id="studentId" placeholder="Enter student ID" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="program">Program</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select program" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="btech">B.Tech</SelectItem>
                                                <SelectItem value="mtech">M.Tech</SelectItem>
                                                <SelectItem value="phd">Ph.D</SelectItem>
                                                <SelectItem value="mba">MBA</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="department">Department</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select department" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="cse">Computer Science & Engineering</SelectItem>
                                                <SelectItem value="ece">Electronics & Communication</SelectItem>
                                                <SelectItem value="me">Mechanical Engineering</SelectItem>
                                                <SelectItem value="ce">Civil Engineering</SelectItem>
                                                <SelectItem value="ee">Electrical Engineering</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="year">Year of Study</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select year" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="1">First Year</SelectItem>
                                                <SelectItem value="2">Second Year</SelectItem>
                                                <SelectItem value="3">Third Year</SelectItem>
                                                <SelectItem value="4">Fourth Year</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="cgpa">CGPA</Label>
                                    <Input id="cgpa" type="number" step="0.01" placeholder="Enter CGPA" />
                                    <p className="text-xs text-muted-foreground">Enter your current CGPA (0-10 scale)</p>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Room Preferences */}
                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium">Room Preferences</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Select your preferred room types (in order of preference)
                                    </p>
                                </div>
                                <div className="grid gap-4 md:grid-cols-2">
                                    {roomTypes.map((room, index) => {
                                        const isSelected = selectedRooms.includes(room.id);
                                        const preferenceNumber = selectedRooms.indexOf(room.id) + 1;

                                        return (
                                            <button
                                                key={room.id}
                                                onClick={() => toggleRoomSelection(room.id)}
                                                className={cn(
                                                    "relative rounded-lg border-2 p-6 text-left transition-all",
                                                    isSelected
                                                        ? "border-primary bg-accent"
                                                        : "border-border hover:border-primary hover:bg-accent/50"
                                                )}
                                            >
                                                {isSelected && (
                                                    <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-medium text-white">
                                                        {preferenceNumber}
                                                    </div>
                                                )}
                                                <div className={cn("mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg", room.color)}>
                                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M12 3L2 9v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9l-10-6z" />
                                                    </svg>
                                                </div>
                                                <h4 className="font-medium">{room.name}</h4>
                                                <p className="text-sm text-muted-foreground">{room.price}</p>
                                            </button>
                                        );
                                    })}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Click on room types to select your preferences. The number indicates your preference order.
                                </p>
                            </div>
                        )}

                        {/* Step 4: Documents */}
                        {currentStep === 4 && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium">Upload Documents</h3>
                                    <p className="text-sm text-muted-foreground">Upload required documents for verification</p>
                                </div>
                                <div className="space-y-4">
                                    {["Student ID Card", "Academic Transcript", "Passport Size Photo", "Parent/Guardian ID Proof"].map((doc) => (
                                        <div key={doc} className="space-y-2">
                                            <Label>{doc}</Label>
                                            <div className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-primary hover:bg-accent">
                                                <div className="text-center">
                                                    <UploadIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                                                    <p className="mt-2 font-medium">Click to upload</p>
                                                    <p className="text-sm text-muted-foreground">PDF or Image (max 5MB)</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                            <Button
                                variant="outline"
                                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                                disabled={currentStep === 1}
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Previous
                            </Button>
                            {currentStep < steps.length ? (
                                <Button onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}>
                                    Next
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            ) : (
                                <Button asChild>
                                    <Link href="/student/dashboard">Submit Application</Link>
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
