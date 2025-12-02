"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    Home,
    Upload,
    CreditCard,
    Users,
    Building2,
    ClipboardCheck,
    LogOut,
    FileBarChart,
} from "lucide-react";

interface SidebarProps {
    userType: "student" | "admin";
}

const studentNavItems = [
    {
        title: "Dashboard",
        href: "/student/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Apply for Hostel",
        href: "/student/application",
        icon: FileText,
    },
    {
        title: "Room Status",
        href: "/student/room-status",
        icon: Home,
    },
    {
        title: "Documents",
        href: "/student/documents",
        icon: Upload,
    },
    {
        title: "Payments",
        href: "/student/payments",
        icon: CreditCard,
    },
];

const adminNavItems = [
    {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Applications",
        href: "/admin/applications",
        icon: FileText,
    },
    {
        title: "Room Management",
        href: "/admin/rooms",
        icon: Building2,
    },
    {
        title: "Allotments",
        href: "/admin/allotments",
        icon: ClipboardCheck,
    },
    {
        title: "Vacate Requests",
        href: "/admin/vacate",
        icon: LogOut,
    },
    {
        title: "Reports",
        href: "/admin/reports",
        icon: FileBarChart,
    },
];

export function Sidebar({ userType }: SidebarProps) {
    const pathname = usePathname();
    const navItems = userType === "student" ? studentNavItems : adminNavItems;

    return (
        <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card">
            <nav className="flex flex-col gap-1 p-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-accent text-accent-foreground"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{item.title}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
