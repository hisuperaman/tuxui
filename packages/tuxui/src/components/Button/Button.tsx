import React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Spinner } from "../Spinner/Spinner";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center whitespace-nowrap",
    "font-medium select-none cursor-pointer border",
    "transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-out",
    "active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-transparent bg-tux-primary text-tux-primary-fg shadow-tux-sm",
          "hover:bg-tux-primary-hover",
        ],
        secondary: [
          "border-transparent bg-tux-muted text-tux-fg",
          "hover:bg-tux-border",
        ],
        outline: [
          "border-tux-border bg-tux-bg text-tux-fg shadow-tux-sm",
          "hover:border-tux-border-strong hover:bg-tux-bg-subtle",
        ],
        ghost: [
          "border-transparent bg-transparent text-tux-fg",
          "hover:bg-tux-muted",
        ],
        destructive: [
          "border-transparent bg-tux-danger text-tux-danger-fg shadow-tux-sm",
          "hover:bg-tux-danger/90",
        ],
        link: [
          "border-transparent bg-transparent text-tux-fg underline-offset-4",
          "hover:underline active:scale-100",
        ],
      },
      size: {
        xs:        "h-7 gap-1 rounded-tux-sm px-2 text-xs [&_svg]:size-3.5",
        sm:        "h-8 gap-1.5 rounded-tux px-3 text-[13px] [&_svg]:size-3.5",
        md:        "h-9 gap-2 rounded-tux px-4 text-sm [&_svg]:size-4",
        lg:        "h-10 gap-2 rounded-tux px-5 text-sm [&_svg]:size-4",
        xl:        "h-11 gap-2 rounded-tux-lg px-6 text-[15px] [&_svg]:size-4",
        "icon-xs": "size-7 rounded-tux-sm [&_svg]:size-3.5",
        "icon-sm": "size-8 rounded-tux [&_svg]:size-4",
        icon:      "size-9 rounded-tux [&_svg]:size-4",
        "icon-lg": "size-10 rounded-tux [&_svg]:size-[18px]",
      },
    },
    compoundVariants: [
      { variant: "link", className: "h-auto px-0" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a link) with button styles. */
  asChild?: boolean;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      type,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? type : (type ?? "button")}
        disabled={asChild ? undefined : disabled || loading}
        aria-disabled={asChild && (disabled || loading) ? true : undefined}
        aria-busy={loading || undefined}
        data-loading={loading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading ? <Spinner size="sm" color="inherit" label="Loading" /> : leftIcon}
        <Slottable>{children}</Slottable>
        {!loading && rightIcon}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
