import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusVariant = "success" | "pending" | "error" | "info" | "warning";

interface StatusBadgeProps {
    status: string;
    variant?: StatusVariant;
}

const variantStyles: Record<StatusVariant, string> = {
    success: "bg-[#E6F4EA] text-[#188038] hover:bg-[#E6F4EA]",
    pending: "bg-[#FEF7E0] text-[#B06000] hover:bg-[#FEF7E0]",
    error: "bg-[#FCE8E6] text-[#D93025] hover:bg-[#FCE8E6]",
    info: "bg-[#E8F0FE] text-[#1A73E8] hover:bg-[#E8F0FE]",
    warning: "bg-[#FEF7E0] text-[#F9AB00] hover:bg-[#FEF7E0]",
};

export function StatusBadge({ status, variant = "info" }: StatusBadgeProps) {
    return (
        <Badge className={cn("font-medium", variantStyles[variant])}>
            {status}
        </Badge>
    );
}
