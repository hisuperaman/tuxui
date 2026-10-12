import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva(
  [
    "inline-flex shrink-0 items-center whitespace-nowrap border font-medium leading-none",
    "rounded-tux-sm transition-colors duration-100",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default:     "border-tux-border bg-tux-muted text-tux-fg",
        primary:     "border-transparent bg-tux-primary text-tux-primary-fg",
        secondary:   "border-transparent bg-tux-muted text-tux-fg-muted",
        outline:     "border-tux-border bg-transparent text-tux-fg",
        success:     "border-tux-success/25 bg-tux-success/10 text-tux-success",
        warning:     "border-tux-warning/25 bg-tux-warning/10 text-tux-warning",
        destructive: "border-tux-danger/25 bg-tux-danger/10 text-tux-danger",
        info:        "border-tux-info/25 bg-tux-info/10 text-tux-info",
        muted:       "border-transparent bg-transparent text-tux-fg-muted",
      },
      size: {
        xs: "h-4 gap-1 px-1 text-[10px] [&_svg]:size-2.5",
        sm: "h-5 gap-1 px-1.5 text-[11px] [&_svg]:size-3",
        md: "h-[22px] gap-1.5 px-2 text-xs [&_svg]:size-3",
        lg: "h-6 gap-1.5 px-2.5 text-[13px] [&_svg]:size-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Leading status dot in the badge's color. */
  dot?: boolean;
  icon?: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant, size, dot, icon, className, children, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot ? <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" /> : icon}
      {children}
    </span>
  )
);
Badge.displayName = "Badge";

export { badgeVariants };
