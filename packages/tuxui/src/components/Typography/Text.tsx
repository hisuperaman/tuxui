import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const textVariants = cva("text-tux-fg", {
  variants: {
    size: {
      xs: "text-xs leading-normal",
      sm: "text-sm leading-relaxed",
      md: "text-[15px] leading-relaxed",
      lg: "text-lg leading-relaxed",
      xl: "text-xl leading-relaxed",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    muted: {
      true: "text-tux-fg-muted",
      false: "",
    },
    mono: {
      true: "font-tux-mono",
      false: "",
    },
    truncate: {
      true: "truncate",
      false: "",
    },
  },
  defaultVariants: { size: "md", weight: "normal", muted: false, mono: false, truncate: false },
});

export interface TextProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  /** Rendered element. @default "p" */
  as?: "p" | "span" | "div" | "label" | "strong" | "em" | "small" | "li" | "code";
}

/**
 * @example
 * <Text>Body copy</Text>
 * <Text size="sm" muted>Helper text</Text>
 * <Text mono size="sm">~/.config/tuxui</Text>
 */
export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as = "p", size, weight, muted, mono, truncate, className, ...props }, ref) => {
    const Comp = as as React.ElementType;
    return (
      <Comp
        ref={ref}
        className={cn(textVariants({ size, weight, muted, mono, truncate }), className)}
        {...props}
      />
    );
  }
);
Text.displayName = "Text";
