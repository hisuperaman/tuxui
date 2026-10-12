import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { toast, type ToastData, type ToastVariant } from "./toast";

const icons: Record<ToastVariant, React.ReactNode> = {
  default:     null,
  info:        <Info className="text-tux-info" />,
  success:     <CheckCircle2 className="text-tux-success" />,
  warning:     <AlertTriangle className="text-tux-warning" />,
  destructive: <XCircle className="text-tux-danger" />,
};

function ToastItem({ id, title, description, variant = "default", action, leaving }: ToastData) {
  const icon = icons[variant];
  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full items-start gap-3 rounded-tux-lg border border-tux-border bg-tux-overlay p-4",
        "text-tux-fg shadow-tux-lg",
        leaving ? "animate-tux-toast-out" : "animate-tux-toast-in"
      )}
    >
      {icon && <span className="mt-0.5 flex shrink-0 [&_svg]:size-4">{icon}</span>}

      <div className="min-w-0 flex-1">
        {title && <p className="text-sm font-medium leading-5">{title}</p>}
        {description && <p className="mt-0.5 text-[13px] leading-snug text-tux-fg-muted">{description}</p>}
      </div>

      {action && (
        <button
          type="button"
          onClick={() => {
            action.onClick();
            toast.dismiss(id);
          }}
          className={cn(
            "h-7 shrink-0 rounded-tux bg-tux-primary px-2.5 text-xs font-medium text-tux-primary-fg",
            "transition-colors hover:bg-tux-primary-hover",
            focusRing
          )}
        >
          {action.label}
        </button>
      )}

      <button
        type="button"
        onClick={() => toast.dismiss(id)}
        aria-label="Dismiss notification"
        className={cn(
          "-mr-1 -mt-1 flex size-6 shrink-0 items-center justify-center rounded-tux-sm",
          "text-tux-fg-subtle transition-colors hover:bg-tux-muted hover:text-tux-fg",
          focusRing
        )}
      >
        <X size={14} />
      </button>
    </div>
  );
}

export interface ToasterProps {
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
  className?: string;
}

const positions: Record<NonNullable<ToasterProps["position"]>, string> = {
  "top-left":      "top-4 left-4",
  "top-center":    "top-4 left-1/2 -translate-x-1/2",
  "top-right":     "top-4 right-4",
  "bottom-left":   "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right":  "bottom-4 right-4",
};

/** Renders toasts created with `toast()`. Mount once near your app root. */
export function Toaster({ position = "bottom-right", className }: ToasterProps) {
  const [items, setItems] = useState<ToastData[]>([]);
  useEffect(() => toast.subscribe(setItems), []);

  return (
    <section
      aria-label="Notifications"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2",
        positions[position],
        className
      )}
    >
      {items.map((t) => (
        <ToastItem key={t.id} {...t} />
      ))}
    </section>
  );
}
