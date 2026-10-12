import React from "react";
import * as Radix from "@radix-ui/react-radio-group";
import { cn } from "../../utils/cn";
import { errorText, focusRing, helperText as helperTextClass, labelText } from "../../utils/styles";

export interface RadioGroupProps extends React.ComponentPropsWithoutRef<typeof Radix.Root> {
  label?: string;
  error?: string;
  helperText?: string;
  direction?: "vertical" | "horizontal";
}

export const RadioGroup = React.forwardRef<React.ElementRef<typeof Radix.Root>, RadioGroupProps>(
  ({ label, error, helperText, direction = "vertical", className, children, ...props }, ref) => {
    const baseId = React.useId();
    const labelId = `${baseId}-label`;
    const descId = `${baseId}-desc`;
    const message = error ?? helperText;

    return (
      <div className="flex flex-col gap-3">
        {label && (
          <span id={labelId} className={labelText}>
            {label}
          </span>
        )}
        <Radix.Root
          ref={ref}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={message ? descId : undefined}
          aria-invalid={error ? true : undefined}
          orientation={direction}
          className={cn(
            "flex",
            direction === "vertical" ? "flex-col gap-3" : "flex-row flex-wrap gap-x-6 gap-y-3",
            className
          )}
          {...props}
        >
          {children}
        </Radix.Root>
        {message && (
          <p id={descId} className={error ? errorText : helperTextClass}>
            {message}
          </p>
        )}
      </div>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export interface RadioProps extends Omit<React.ComponentPropsWithoutRef<typeof Radix.Item>, "asChild"> {
  label?: React.ReactNode;
  helperText?: string;
}

export const Radio = React.forwardRef<React.ElementRef<typeof Radix.Item>, RadioProps>(
  ({ label, helperText, className, id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const uid = id ?? generatedId;

    const item = (
      <Radix.Item
        ref={ref}
        id={uid}
        disabled={disabled}
        className={cn(
          "peer flex size-4 shrink-0 items-center justify-center rounded-full",
          "border border-tux-border-strong bg-tux-bg shadow-tux-sm",
          "transition-[background-color,border-color] duration-100",
          "hover:border-tux-ring",
          "data-[state=checked]:border-tux-primary data-[state=checked]:bg-tux-primary",
          "disabled:cursor-not-allowed disabled:opacity-50",
          focusRing,
          className
        )}
        {...props}
      >
        <Radix.Indicator className="size-1.5 rounded-full bg-tux-primary-fg" />
      </Radix.Item>
    );

    if (!label && !helperText) return item;

    return (
      <div className="flex items-start gap-2.5">
        <div className="flex h-5 items-center">{item}</div>
        <label
          htmlFor={uid}
          className={cn("flex cursor-pointer select-none flex-col gap-0.5", disabled && "cursor-not-allowed opacity-50")}
        >
          {label && <span className="text-sm leading-5 text-tux-fg">{label}</span>}
          {helperText && <span className={helperTextClass}>{helperText}</span>}
        </label>
      </div>
    );
  }
);
Radio.displayName = "Radio";
