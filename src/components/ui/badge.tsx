import { type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-medium",
  {
    variants: {
      variant: {
        default: "bg-slate-100 text-slate-700",
        primary: "bg-primary-50 text-primary-700",
        success: "bg-success-50 text-success-600",
        warning: "bg-warning-50 text-warning-600",
        destructive: "bg-destructive-50 text-destructive-600",
        outline: "border border-slate-200 text-slate-600 bg-white",
      },
      size: {
        sm: "h-5 px-2 text-xs rounded-md",
        md: "h-6 px-2.5 text-xs rounded-md",
        lg: "h-7 px-3 text-sm rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

// Verification badge - clean, minimal
interface VerificationBadgeProps {
  status: "pending" | "approved" | "rejected";
  className?: string;
}

function VerificationBadge({ status, className }: VerificationBadgeProps) {
  const config = {
    pending: {
      icon: Clock,
      label: "Pending",
      classes: "bg-warning-50 text-warning-600",
    },
    approved: {
      icon: CheckCircle2,
      label: "Verified",
      classes: "bg-primary-50 text-primary-700",
    },
    rejected: {
      icon: XCircle,
      label: "Rejected",
      classes: "bg-destructive-50 text-destructive-600",
    },
  };

  const { icon: Icon, label, classes } = config[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
        classes,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}

// Status badge for bookings/trips
interface StatusBadgeProps {
  status: string;
  className?: string;
}

function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants: Record<string, VariantProps<typeof badgeVariants>["variant"]> = {
    pending: "warning",
    confirmed: "primary",
    paid: "success",
    in_progress: "primary",
    completed: "success",
    cancelled: "destructive",
    scheduled: "default",
    started: "primary",
  };

  const labels: Record<string, string> = {
    pending: "Pending",
    confirmed: "Confirmed",
    paid: "Paid",
    in_progress: "In Progress",
    completed: "Completed",
    cancelled: "Cancelled",
    scheduled: "Scheduled",
    started: "Started",
  };

  return (
    <Badge variant={variants[status] || "default"} className={className}>
      {labels[status] || status}
    </Badge>
  );
}

export { Badge, badgeVariants, VerificationBadge, StatusBadge };
