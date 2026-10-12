import React from "react";
import { cn } from "../../utils/cn";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** Centered label — horizontal only. */
  label?: React.ReactNode;
}

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", label, className, ...props }, ref) => {
    if (orientation === "vertical") {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="vertical"
          className={cn("w-px shrink-0 self-stretch bg-tux-border", className)}
          {...props}
        />
      );
    }

    if (label) {
      return (
        <div ref={ref} role="separator" className={cn("flex w-full items-center gap-3", className)} {...props}>
          <span className="h-px flex-1 bg-tux-border" />
          <span className="shrink-0 select-none text-xs text-tux-fg-subtle">{label}</span>
          <span className="h-px flex-1 bg-tux-border" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="horizontal"
        className={cn("h-px w-full shrink-0 bg-tux-border", className)}
        {...props}
      />
    );
  }
);
Divider.displayName = "Divider";
