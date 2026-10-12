import React from "react";
import * as Radix from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "../../utils/cn";
import { fieldBase, floatingPanel, menuItem } from "../../utils/styles";

export const Select = Radix.Root;
export const SelectGroup = Radix.Group;
export const SelectValue = Radix.Value;

export const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof Radix.Trigger>,
  React.ComponentPropsWithoutRef<typeof Radix.Trigger> & { error?: boolean }
>(({ className, error, children, ...props }, ref) => (
  <Radix.Trigger
    ref={ref}
    aria-invalid={error ? true : undefined}
    className={cn(
      fieldBase,
      "group flex h-9 cursor-pointer items-center justify-between gap-2 px-3 text-left",
      "data-[placeholder]:text-tux-fg-subtle",
      "data-[state=open]:border-tux-ring data-[state=open]:ring-3 data-[state=open]:ring-tux-ring/20",
      "[&>span]:truncate",
      className
    )}
    {...props}
  >
    {children}
    <Radix.Icon asChild>
      <ChevronDown
        size={16}
        className="shrink-0 text-tux-fg-subtle transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </Radix.Icon>
  </Radix.Trigger>
));
SelectTrigger.displayName = "SelectTrigger";

const scrollButton = "flex h-6 cursor-default items-center justify-center text-tux-fg-subtle";

export const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof Radix.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof Radix.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <Radix.ScrollUpButton ref={ref} className={cn(scrollButton, className)} {...props}>
    <ChevronUp size={14} />
  </Radix.ScrollUpButton>
));
SelectScrollUpButton.displayName = "SelectScrollUpButton";

export const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof Radix.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof Radix.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <Radix.ScrollDownButton ref={ref} className={cn(scrollButton, className)} {...props}>
    <ChevronDown size={14} />
  </Radix.ScrollDownButton>
));
SelectScrollDownButton.displayName = "SelectScrollDownButton";

export const SelectContent = React.forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(({ className, children, position = "popper", sideOffset = 4, ...props }, ref) => (
  <Radix.Portal>
    <Radix.Content
      ref={ref}
      position={position}
      sideOffset={position === "popper" ? sideOffset : undefined}
      className={cn(
        floatingPanel,
        "relative min-w-[8rem] overflow-hidden",
        "origin-(--radix-select-content-transform-origin)",
        position === "popper" && "max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width)",
        className
      )}
      {...props}
    >
      <SelectScrollUpButton />
      <Radix.Viewport className="p-1">{children}</Radix.Viewport>
      <SelectScrollDownButton />
    </Radix.Content>
  </Radix.Portal>
));
SelectContent.displayName = "SelectContent";

export const SelectLabel = React.forwardRef<
  React.ElementRef<typeof Radix.Label>,
  React.ComponentPropsWithoutRef<typeof Radix.Label>
>(({ className, ...props }, ref) => (
  <Radix.Label ref={ref} className={cn("px-2 pb-1 pt-2 text-xs font-medium text-tux-fg-subtle", className)} {...props} />
));
SelectLabel.displayName = "SelectLabel";

export const SelectItem = React.forwardRef<
  React.ElementRef<typeof Radix.Item>,
  React.ComponentPropsWithoutRef<typeof Radix.Item>
>(({ className, children, ...props }, ref) => (
  <Radix.Item ref={ref} className={cn(menuItem, "w-full cursor-pointer pr-8", className)} {...props}>
    <Radix.ItemText>{children}</Radix.ItemText>
    <span className="absolute right-2 flex size-4 items-center justify-center">
      <Radix.ItemIndicator>
        <Check strokeWidth={2.5} />
      </Radix.ItemIndicator>
    </span>
  </Radix.Item>
));
SelectItem.displayName = "SelectItem";

export const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof Radix.Separator>,
  React.ComponentPropsWithoutRef<typeof Radix.Separator>
>(({ className, ...props }, ref) => (
  <Radix.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-tux-border", className)} {...props} />
));
SelectSeparator.displayName = "SelectSeparator";
