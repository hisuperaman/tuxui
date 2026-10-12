import React from "react";
import * as Radix from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export const ModalRoot = Radix.Root;
export const ModalTrigger = Radix.Trigger;
export const ModalClose = Radix.Close;
export const ModalPortal = Radix.Portal;

/* ─── Overlay ──────────────────────────────────────────────────── */
export const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof Radix.Overlay>,
  React.ComponentPropsWithoutRef<typeof Radix.Overlay>
>(({ className, ...props }, ref) => (
  <Radix.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]",
      "data-[state=open]:animate-tux-fade-in data-[state=closed]:animate-tux-fade-out",
      className
    )}
    {...props}
  />
));
ModalOverlay.displayName = "ModalOverlay";

/* ─── Content ──────────────────────────────────────────────────── */
const sizes = {
  xs:    "max-w-xs",
  sm:    "max-w-sm",
  md:    "max-w-md",
  lg:    "max-w-lg",
  xl:    "max-w-xl",
  "2xl": "max-w-2xl",
  full:  "max-w-[calc(100dvw-2rem)]",
} as const;

export interface ModalContentProps extends Omit<React.ComponentPropsWithoutRef<typeof Radix.Content>, "title"> {
  size?: keyof typeof sizes;
  showClose?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
}

export const ModalContent = React.forwardRef<React.ElementRef<typeof Radix.Content>, ModalContentProps>(
  ({ size = "md", showClose = true, title, description, className, children, ...props }, ref) => (
    <Radix.Portal>
      <ModalOverlay />
      <Radix.Content
        ref={ref}
        className={cn(
          "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col",
          "overflow-y-auto rounded-tux-xl border border-tux-border bg-tux-overlay p-6 text-tux-fg shadow-tux-lg outline-none",
          "data-[state=open]:animate-tux-in data-[state=closed]:animate-tux-out",
          sizes[size],
          className
        )}
        {...props}
      >
        {(title || description) && (
          <ModalHeader>
            {title && <ModalTitle>{title}</ModalTitle>}
            {description && <ModalDescription>{description}</ModalDescription>}
          </ModalHeader>
        )}

        {children}

        {showClose && (
          <Radix.Close
            aria-label="Close"
            className={cn(
              "absolute right-4 top-4 flex size-7 items-center justify-center rounded-tux",
              "text-tux-fg-subtle transition-colors hover:bg-tux-muted hover:text-tux-fg",
              focusRing
            )}
          >
            <X size={16} />
          </Radix.Close>
        )}
      </Radix.Content>
    </Radix.Portal>
  )
);
ModalContent.displayName = "ModalContent";

/* ─── Header / Title / Description / Footer ───────────────────── */
export const ModalHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mb-4 flex flex-col gap-1.5 pr-8", className)} {...props} />
  )
);
ModalHeader.displayName = "ModalHeader";

export const ModalTitle = React.forwardRef<
  React.ElementRef<typeof Radix.Title>,
  React.ComponentPropsWithoutRef<typeof Radix.Title>
>(({ className, ...props }, ref) => (
  <Radix.Title
    ref={ref}
    className={cn("text-base font-semibold leading-snug tracking-[-0.01em] text-tux-fg", className)}
    {...props}
  />
));
ModalTitle.displayName = "ModalTitle";

export const ModalDescription = React.forwardRef<
  React.ElementRef<typeof Radix.Description>,
  React.ComponentPropsWithoutRef<typeof Radix.Description>
>(({ className, ...props }, ref) => (
  <Radix.Description ref={ref} className={cn("text-sm leading-relaxed text-tux-fg-muted", className)} {...props} />
));
ModalDescription.displayName = "ModalDescription";

export const ModalFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "-mx-6 -mb-6 mt-6 flex flex-col-reverse gap-2 border-t border-tux-border bg-tux-bg-subtle px-6 py-4",
        "sm:flex-row sm:items-center sm:justify-end",
        className
      )}
      {...props}
    />
  )
);
ModalFooter.displayName = "ModalFooter";

/* ─── Convenience wrapper ──────────────────────────────────────── */
export interface ModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  size?: ModalContentProps["size"];
  showClose?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Modal({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  title,
  description,
  size = "md",
  showClose,
  className,
  children,
}: ModalProps) {
  return (
    <ModalRoot open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <ModalTrigger asChild>{trigger}</ModalTrigger>}
      <ModalContent size={size} title={title} description={description} showClose={showClose} className={className}>
        {children}
      </ModalContent>
    </ModalRoot>
  );
}
