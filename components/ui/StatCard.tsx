import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description?: string;
    trend?: {
        value: string;
        isPositive: boolean;
    };
    className?: string;
}

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
    trend,
    className,
}: StatCardProps) {
    return (
        <Card className={cn("", className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                    <Icon className="h-5 w-5 text-accent-foreground" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-medium text-foreground">{value}</div>
                {description && (
                    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                )}
                {trend && (
                    <p
                        className={cn(
                            "mt-2 text-xs font-medium",
                            trend.isPositive ? "text-success" : "text-destructive"
                        )}
                    >
                        {trend.isPositive ? "↑" : "↓"} {trend.value}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
