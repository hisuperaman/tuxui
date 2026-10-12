import React from "react";
import { cn } from "../../utils/cn";
import { errorText, fieldBase, helperText as helperTextClass, labelText } from "../../utils/styles";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  /** Error message. Also marks the textarea as invalid. */
  error?: string;
  wrapperClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helperText, error, className, wrapperClassName, id, disabled, required, ...props }, ref) => {
    const generatedId = React.useId();
    const uid = id ?? generatedId;
    const descId = `${uid}-desc`;
    const message = error ?? helperText;

    const textarea = (
      <textarea
        ref={ref}
        id={uid}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? descId : undefined}
        className={cn(fieldBase, "min-h-24 resize-y px-3 py-2 leading-relaxed", className)}
        {...props}
      />
    );

    if (!label && !message && !wrapperClassName) return textarea;

    return (
      <div className={cn("flex w-full flex-col gap-2", wrapperClassName)}>
        {label && (
          <label htmlFor={uid} className={cn(labelText, disabled && "opacity-50")}>
            {label}
            {required && <span aria-hidden className="ml-0.5 text-tux-danger">*</span>}
          </label>
        )}
        {textarea}
        {message && (
          <p id={descId} className={error ? errorText : helperTextClass}>
            {message}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
