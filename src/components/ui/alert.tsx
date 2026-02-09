import { type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";

const alertVariants = cva(
  "flex gap-3 rounded-lg p-4 text-sm",
  {
    variants: {
      variant: {
        error: "bg-destructive-50 text-destructive-600 border border-destructive-500/20",
        warning: "bg-warning-50 text-warning-600 border border-warning-500/20",
        success: "bg-success-50 text-success-600 border border-success-500/20",
        info: "bg-primary-50 text-primary-700 border border-primary-500/20",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

const iconMap = {
  error: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
};

export interface AlertProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

function Alert({ className, variant = "info", title, children, ...props }: AlertProps) {
  const Icon = iconMap[variant || "info"];

  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <div className="flex-1">
        {title && <p className="font-medium mb-1">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export { Alert, alertVariants };
