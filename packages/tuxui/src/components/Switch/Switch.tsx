import React from "react";
import * as Radix from "@radix-ui/react-switch";
import { cn } from "../../utils/cn";
import { errorText, focusRing, helperText as helperTextClass } from "../../utils/styles";

export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<typeof Radix.Root>, "asChild"> {
  label?: React.ReactNode;
  helperText?: string;
  error?: string;
  labelPosition?: "left" | "right";
  size?: "sm" | "md";
}

export const Switch = React.forwardRef<React.ElementRef<typeof Radix.Root>, SwitchProps>(
  ({ label, helperText, error, labelPosition = "right", size = "md", className, id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const uid = id ?? generatedId;
    const descId = `${uid}-desc`;
    const message = error ?? helperText;

    const control = (
      <Radix.Root
        ref={ref}
        id={uid}
        disabled={disabled}
        aria-describedby={message ? descId : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(
          "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent",
          "bg-tux-border-strong transition-colors duration-200 ease-out",
          "data-[state=checked]:bg-tux-primary",
          "aria-invalid:bg-tux-danger/40",
          "disabled:cursor-not-allowed disabled:opacity-50",
          focusRing,
          size === "sm" ? "h-4 w-7" : "h-5 w-9",
          className
        )}
        {...props}
      >
        <Radix.Thumb
          className={cn(
            "pointer-events-none block rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.25)]",
            "transition-[translate,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "data-[state=checked]:bg-tux-primary-fg",
            size === "sm"
              ? "size-3 data-[state=checked]:translate-x-3"
              : "size-4 data-[state=checked]:translate-x-4"
          )}
        />
      </Radix.Root>
    );

    if (!label && !message) return control;

    const text = (
      <div className="flex flex-col gap-0.5">
        {label && (
          <label
            htmlFor={uid}
            className={cn("cursor-pointer select-none text-sm leading-5 text-tux-fg", disabled && "cursor-not-allowed opacity-50")}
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
    );

    return (
      <div className={cn("flex items-start gap-3", labelPosition === "left" && "justify-between")}>
        {labelPosition === "left" && text}
        <div className="flex h-5 items-center">{control}</div>
        {labelPosition === "right" && text}
      </div>
    );
  }
);
Switch.displayName = "Switch";
