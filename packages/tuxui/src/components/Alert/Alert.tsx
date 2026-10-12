import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-tux-lg border px-4 py-3 text-sm",
  {
    variants: {
      variant: {
        default:     "border-tux-border bg-tux-surface",
        info:        "border-tux-info/25 bg-tux-info/[0.04]",
        success:     "border-tux-success/25 bg-tux-success/[0.04]",
        warning:     "border-tux-warning/30 bg-tux-warning/[0.05]",
        destructive: "border-tux-danger/25 bg-tux-danger/[0.04]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

const icons = {
  default:     { Icon: Info,          color: "text-tux-fg-muted" },
  info:        { Icon: Info,          color: "text-tux-info" },
  success:     { Icon: CheckCircle2,  color: "text-tux-success" },
  warning:     { Icon: AlertTriangle, color: "text-tux-warning" },
  destructive: { Icon: XCircle,       color: "text-tux-danger" },
} as const;

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  /** Replace the variant icon. Pass `null` to hide it. */
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant, title, icon, dismissible, onDismiss, className, children, ...props }, ref) => {
    const [dismissed, setDismissed] = React.useState(false);
    const { Icon, color } = icons[variant ?? "default"];

    if (dismissed) return null;

    return (
      <div
        ref={ref}
        role={variant === "destructive" || variant === "warning" ? "alert" : "status"}
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        {icon !== null && (
          <span className={cn("mt-px flex shrink-0 [&_svg]:size-4", color)}>
            {icon ?? <Icon strokeWidth={2} />}
          </span>
        )}

        <div className="min-w-0 flex-1 space-y-1">
          {title && <p className="font-medium leading-5 text-tux-fg">{title}</p>}
          {children && <div className="leading-5 text-tux-fg-muted">{children}</div>}
        </div>

        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => {
              onDismiss?.();
              setDismissed(true);
            }}
            className={cn(
              "-mr-1 flex size-6 shrink-0 items-center justify-center rounded-tux-sm",
              "text-tux-fg-subtle transition-colors hover:bg-tux-muted hover:text-tux-fg",
              focusRing
            )}
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  }
);
Alert.displayName = "Alert";
