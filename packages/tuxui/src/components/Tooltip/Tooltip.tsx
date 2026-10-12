import React from "react";
import * as Radix from "@radix-ui/react-tooltip";
import { cn } from "../../utils/cn";

export const TooltipProvider = Radix.Provider;
export const TooltipRoot = Radix.Root;
export const TooltipTrigger = Radix.Trigger;

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(({ className, sideOffset = 6, ...props }, ref) => (
  <Radix.Portal>
    <Radix.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-w-72 rounded-tux-sm bg-tux-fg px-2 py-1 text-xs font-medium leading-snug text-tux-bg shadow-tux",
        "origin-(--radix-tooltip-content-transform-origin)",
        "animate-tux-in data-[state=closed]:animate-tux-out",
        className
      )}
      {...props}
    />
  </Radix.Portal>
));
TooltipContent.displayName = "TooltipContent";

export interface TooltipProps extends React.ComponentPropsWithoutRef<typeof Radix.Root> {
  content?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Set when the tooltip is already inside a <TooltipProvider>. */
  skipProvider?: boolean;
}

export function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
  delayDuration = 200,
  skipProvider = false,
  ...props
}: TooltipProps) {
  const root = content ? (
    <Radix.Root delayDuration={delayDuration} {...props}>
      <Radix.Trigger asChild>{children}</Radix.Trigger>
      <TooltipContent side={side} align={align}>
        {content}
      </TooltipContent>
    </Radix.Root>
  ) : (
    <Radix.Root delayDuration={delayDuration} {...props}>
      {children}
    </Radix.Root>
  );

  if (skipProvider) return root;
  return <Radix.Provider delayDuration={delayDuration}>{root}</Radix.Provider>;
}
