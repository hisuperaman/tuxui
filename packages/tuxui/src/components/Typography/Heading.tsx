import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const headingVariants = cva("text-tux-fg", {
  variants: {
    level: {
      h1: "text-4xl font-semibold leading-[1.1] tracking-[-0.035em]",
      h2: "text-3xl font-semibold leading-[1.15] tracking-[-0.03em]",
      h3: "text-2xl font-semibold leading-tight tracking-[-0.025em]",
      h4: "text-xl font-semibold leading-snug tracking-[-0.02em]",
      h5: "text-base font-semibold leading-snug tracking-[-0.01em]",
      h6: "text-sm font-semibold leading-snug",
    },
    muted: {
      true: "text-tux-fg-muted",
      false: "",
    },
  },
  defaultVariants: { level: "h2", muted: false },
});

type TagLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    Omit<VariantProps<typeof headingVariants>, "level"> {
  /** Semantic level — numeric (1–6) or tag ("h1"–"h6"). @default 2 */
  level?: 1 | 2 | 3 | 4 | 5 | 6 | TagLevel;
  /** Render a different element while keeping the level's styles. */
  as?: TagLevel | "p" | "span" | "div";
}

/**
 * @example
 * <Heading level={1}>System Settings</Heading>
 * <Heading level={3} muted>Subtitle</Heading>
 */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level = 2, as, muted, className, ...props }, ref) => {
    const tag: TagLevel = typeof level === "number" ? `h${level}` : level;
    const Comp = (as ?? tag) as React.ElementType;
    return <Comp ref={ref} className={cn(headingVariants({ level: tag, muted }), className)} {...props} />;
  }
);
Heading.displayName = "Heading";
