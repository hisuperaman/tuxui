import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const stackVariants = cva("flex", {
  variants: {
    direction: {
      row:           "flex-row",
      col:           "flex-col",
      "row-reverse": "flex-row-reverse",
      "col-reverse": "flex-col-reverse",
    },
    align: {
      start:    "items-start",
      center:   "items-center",
      end:      "items-end",
      stretch:  "items-stretch",
      baseline: "items-baseline",
    },
    justify: {
      start:   "justify-start",
      center:  "justify-center",
      end:     "justify-end",
      between: "justify-between",
      around:  "justify-around",
      evenly:  "justify-evenly",
    },
    wrap: {
      true:  "flex-wrap",
      false: "flex-nowrap",
    },
    spacing: {
      none: "gap-0",
      xs:   "gap-1",
      sm:   "gap-2",
      md:   "gap-4",
      lg:   "gap-6",
      xl:   "gap-8",
      "2xl":"gap-12",
    },
  },
  defaultVariants: {
    direction: "col",
    align:     "start",
    justify:   "start",
    wrap:      false,
    spacing:   "md",
  },
});

export interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stackVariants> {
  as?: "div" | "section" | "article" | "aside" | "main" | "header" | "footer" | "nav" | "ul" | "ol" | "li";
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ direction, align, justify, wrap, spacing, as: Tag = "div", className, ...props }, ref) => {
    const Comp = Tag as React.ElementType;
    return (
      <Comp
        ref={ref}
        className={cn(stackVariants({ direction, align, justify, wrap, spacing }), className)}
        {...props}
      />
    );
  }
);
Stack.displayName = "Stack";
