import React from "react";
import * as Radix from "@radix-ui/react-popover";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";
import { floatingPanel, focusRing } from "../../utils/styles";

export const PopoverRoot = Radix.Root;
export const PopoverTrigger = Radix.Trigger;
export const PopoverAnchor = Radix.Anchor;
export const PopoverClose = Radix.Close;

export interface PopoverContentProps extends React.ComponentPropsWithoutRef<typeof Radix.Content> {
  showClose?: boolean;
}

export const PopoverContent = React.forwardRef<React.ElementRef<typeof Radix.Content>, PopoverContentProps>(
  ({ className, align = "center", sideOffset = 6, showClose = false, children, ...props }, ref) => (
    <Radix.Portal>
      <Radix.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          floatingPanel,
          "w-72 p-4 origin-(--radix-popover-content-transform-origin)",
          showClose && "pr-10",
          className
        )}
        {...props}
      >
        {children}
        {showClose && (
          <Radix.Close
            aria-label="Close"
            className={cn(
              "absolute right-2.5 top-2.5 flex size-6 items-center justify-center rounded-tux-sm",
              "text-tux-fg-subtle transition-colors hover:bg-tux-muted hover:text-tux-fg",
              focusRing
            )}
          >
            <X size={14} />
          </Radix.Close>
        )}
      </Radix.Content>
    </Radix.Portal>
  )
);
PopoverContent.displayName = "PopoverContent";

export interface PopoverProps extends React.ComponentPropsWithoutRef<typeof Radix.Root> {
  /** Shortcut: pass a trigger and the children become the popover body. */
  trigger?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  showClose?: boolean;
  contentClassName?: string;
}

export function Popover({
  trigger,
  children,
  side = "bottom",
  align = "start",
  showClose = false,
  contentClassName,
  ...props
}: PopoverProps) {
  if (!trigger) return <PopoverRoot {...props}>{children}</PopoverRoot>;
  return (
    <PopoverRoot {...props}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent side={side} align={align} showClose={showClose} className={contentClassName}>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
