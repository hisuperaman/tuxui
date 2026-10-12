import React from "react";
import * as Radix from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../../utils/cn";
import { errorText, focusRing, helperText as helperTextClass } from "../../utils/styles";

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Radix.Root>, "asChild"> {
  label?: React.ReactNode;
  helperText?: string;
  error?: string;
  /** Shows a dash — e.g. for a "select all" with partial selection. */
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<React.ElementRef<typeof Radix.Root>, CheckboxProps>(
  ({ label, helperText, error, indeterminate, className, id, disabled, checked, ...props }, ref) => {
    const generatedId = React.useId();
    const uid = id ?? generatedId;
    const descId = `${uid}-desc`;
    const message = error ?? helperText;

    const box = (
      <Radix.Root
        ref={ref}
        id={uid}
        checked={indeterminate ? "indeterminate" : checked}
        disabled={disabled}
        aria-describedby={message ? descId : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(
          "peer flex size-4 shrink-0 items-center justify-center rounded-tux-sm",
          "border border-tux-border-strong bg-tux-bg shadow-tux-sm",
          "transition-[background-color,border-color] duration-100",
          "hover:border-tux-ring",
          "data-[state=checked]:border-tux-primary data-[state=checked]:bg-tux-primary",
          "data-[state=indeterminate]:border-tux-primary data-[state=indeterminate]:bg-tux-primary",
          "aria-invalid:border-tux-danger",
          "disabled:cursor-not-allowed disabled:opacity-50",
          focusRing,
          className
        )}
        {...props}
      >
        <Radix.Indicator className="flex text-tux-primary-fg">
          {indeterminate ? <Minus size={12} strokeWidth={3} /> : <Check size={12} strokeWidth={3} />}
        </Radix.Indicator>
      </Radix.Root>
    );

    if (!label && !message) return box;

    return (
      <div className="flex items-start gap-2.5">
        <div className="flex h-5 items-center">{box}</div>
        <div className="flex flex-col gap-1">
          {label && (
            <label
              htmlFor={uid}
              className={cn(
                "cursor-pointer select-none text-sm leading-5 text-tux-fg",
                disabled && "cursor-not-allowed opacity-50"
              )}
            >
              {label}
            </label>
          )}
          {message && (
            <p id={descId} className={error ? errorText : helperTextClass}>
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";
