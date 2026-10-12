import React from "react";
import { cn } from "../../utils/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Highlights the border on hover — for clickable cards. */
  hoverable?: boolean;
  bordered?: boolean;
  shadow?: "none" | "xs" | "sm" | "md" | "lg";
}

const shadows = {
  none: "",
  xs:   "shadow-tux-sm",
  sm:   "shadow-tux-sm",
  md:   "shadow-tux",
  lg:   "shadow-tux-lg",
} as const;

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hoverable = false, bordered = true, shadow = "none", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col overflow-hidden rounded-tux-lg bg-tux-surface text-tux-fg",
        bordered && "border border-tux-border",
        shadows[shadow],
        hoverable && "cursor-pointer transition-colors duration-150 hover:border-tux-border-strong hover:bg-tux-bg-subtle",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 px-5 pt-5 last:pb-5", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-[15px] font-semibold leading-tight tracking-[-0.01em] text-tux-fg", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm leading-relaxed text-tux-fg-muted", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("px-5 py-4 first:pt-5 last:pb-5", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "mt-auto flex items-center gap-2 border-t border-tux-border bg-tux-bg-subtle px-5 py-3",
        className
      )}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";
