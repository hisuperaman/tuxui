import React from "react";
import * as RadixLabel from "@radix-ui/react-label";
import { cn } from "../../utils/cn";
import { errorText, helperText, labelText } from "../../utils/styles";

/* ─── Field ────────────────────────────────────────────────────── */
export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: "xs" | "sm" | "md" | "lg";
}

const gaps = { xs: "gap-1", sm: "gap-1.5", md: "gap-2", lg: "gap-3" } as const;

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ gap = "md", className, ...props }, ref) => (
    <div ref={ref} className={cn("flex w-full flex-col", gaps[gap], className)} {...props} />
  )
);
Field.displayName = "Field";

/* ─── FieldLabel ───────────────────────────────────────────────── */
export interface FieldLabelProps extends React.ComponentPropsWithoutRef<typeof RadixLabel.Root> {
  required?: boolean;
  optional?: boolean;
}

export const FieldLabel = React.forwardRef<React.ElementRef<typeof RadixLabel.Root>, FieldLabelProps>(
  ({ required, optional, className, children, ...props }, ref) => (
    <RadixLabel.Root ref={ref} className={cn("flex items-center gap-1", labelText, className)} {...props}>
      {children}
      {required && <span aria-hidden className="text-tux-danger">*</span>}
      {optional && !required && <span className="text-xs font-normal text-tux-fg-subtle">optional</span>}
    </RadixLabel.Root>
  )
);
FieldLabel.displayName = "FieldLabel";

/* ─── FieldControl ─────────────────────────────────────────────── */
export const FieldControl = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("relative", className)} {...props} />
);
FieldControl.displayName = "FieldControl";

/* ─── FieldDescription ─────────────────────────────────────────── */
export interface FieldDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  error?: boolean;
}

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  ({ error, className, ...props }, ref) => (
    <p ref={ref} className={cn(error ? errorText : helperText, className)} {...props} />
  )
);
FieldDescription.displayName = "FieldDescription";
