import React from "react";
import { cn } from "../../utils/cn";
import { errorText, fieldBase, helperText as helperTextClass, labelText } from "../../utils/styles";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  /** Error message. Also marks the input as invalid. */
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  wrapperClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { label, helperText, error, leftIcon, rightIcon, className, wrapperClassName, id, disabled, required, ...props },
    ref
  ) => {
    const generatedId = React.useId();
    const uid = id ?? generatedId;
    const descId = `${uid}-desc`;
    const message = error ?? helperText;

    const input = (
      <input
        ref={ref}
        id={uid}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? descId : undefined}
        className={cn(
          fieldBase,
          "h-9 px-3",
          "file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-tux-fg",
          leftIcon && "pl-9",
          rightIcon && "pr-9",
          className
        )}
        {...props}
      />
    );

    // Bare input — no wrapper markup when nothing needs wrapping.
    if (!label && !message && !leftIcon && !rightIcon && !wrapperClassName) return input;

    return (
      <div className={cn("flex w-full flex-col gap-2", wrapperClassName)}>
        {label && (
          <label htmlFor={uid} className={cn(labelText, disabled && "opacity-50")}>
            {label}
            {required && <span aria-hidden className="ml-0.5 text-tux-danger">*</span>}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="pointer-events-none absolute left-3 flex text-tux-fg-subtle [&_svg]:size-4">
              {leftIcon}
            </span>
          )}
          {input}
          {rightIcon && (
            <span className="pointer-events-none absolute right-3 flex text-tux-fg-subtle [&_svg]:size-4">
              {rightIcon}
            </span>
          )}
        </div>

        {message && (
          <p id={descId} className={error ? errorText : helperTextClass}>
            {message}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
