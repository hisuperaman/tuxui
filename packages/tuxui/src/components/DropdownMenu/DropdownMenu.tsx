import React from "react";
import * as Radix from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../../utils/cn";
import { floatingPanel, menuItem } from "../../utils/styles";

export const DropdownMenu = Radix.Root;
export const DropdownMenuRoot = Radix.Root;
export const DropdownMenuTrigger = Radix.Trigger;
export const DropdownMenuGroup = Radix.Group;
export const DropdownMenuPortal = Radix.Portal;
export const DropdownMenuSub = Radix.Sub;
export const DropdownMenuRadioGroup = Radix.RadioGroup;

const panel = cn(floatingPanel, "min-w-48 overflow-hidden p-1");

/* ─── Content ──────────────────────────────────────────────────── */
export const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(({ className, sideOffset = 6, align = "start", ...props }, ref) => (
  <Radix.Portal>
    <Radix.Content
      ref={ref}
      sideOffset={sideOffset}
      align={align}
      className={cn(panel, "origin-(--radix-dropdown-menu-content-transform-origin)", className)}
      {...props}
    />
  </Radix.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof Radix.SubContent>,
  React.ComponentPropsWithoutRef<typeof Radix.SubContent>
>(({ className, ...props }, ref) => (
  <Radix.Portal>
    <Radix.SubContent
      ref={ref}
      className={cn(panel, "origin-(--radix-dropdown-menu-content-transform-origin)", className)}
      {...props}
    />
  </Radix.Portal>
));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

/* ─── Item ─────────────────────────────────────────────────────── */
export const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof Radix.Item>,
  React.ComponentPropsWithoutRef<typeof Radix.Item> & { inset?: boolean; destructive?: boolean }
>(({ className, inset, destructive, ...props }, ref) => (
  <Radix.Item
    ref={ref}
    className={cn(
      menuItem,
      "cursor-pointer [&_svg]:text-tux-fg-muted",
      destructive && "text-tux-danger data-[highlighted]:bg-tux-danger/10 [&_svg]:text-tux-danger",
      inset && "pl-8",
      className
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

/* ─── SubTrigger ───────────────────────────────────────────────── */
export const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof Radix.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof Radix.SubTrigger> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => (
  <Radix.SubTrigger
    ref={ref}
    className={cn(menuItem, "cursor-pointer data-[state=open]:bg-tux-muted", inset && "pl-8", className)}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto text-tux-fg-subtle" />
  </Radix.SubTrigger>
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

/* ─── CheckboxItem ─────────────────────────────────────────────── */
export const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof Radix.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof Radix.CheckboxItem>
>(({ className, children, ...props }, ref) => (
  <Radix.CheckboxItem ref={ref} className={cn(menuItem, "cursor-pointer pl-8", className)} {...props}>
    <span className="absolute left-2 flex size-4 items-center justify-center">
      <Radix.ItemIndicator>
        <Check strokeWidth={2.5} />
      </Radix.ItemIndicator>
    </span>
    {children}
  </Radix.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

/* ─── RadioItem ────────────────────────────────────────────────── */
export const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof Radix.RadioItem>,
  React.ComponentPropsWithoutRef<typeof Radix.RadioItem>
>(({ className, children, ...props }, ref) => (
  <Radix.RadioItem ref={ref} className={cn(menuItem, "cursor-pointer pl-8", className)} {...props}>
    <span className="absolute left-2 flex size-4 items-center justify-center">
      <Radix.ItemIndicator>
        <span className="block size-1.5 rounded-full bg-current" />
      </Radix.ItemIndicator>
    </span>
    {children}
  </Radix.RadioItem>
));
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

/* ─── Label ────────────────────────────────────────────────────── */
export const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof Radix.Label>,
  React.ComponentPropsWithoutRef<typeof Radix.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <Radix.Label
    ref={ref}
    className={cn("px-2 pb-1 pt-2 text-xs font-medium text-tux-fg-subtle", inset && "pl-8", className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

/* ─── Separator ────────────────────────────────────────────────── */
export const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof Radix.Separator>,
  React.ComponentPropsWithoutRef<typeof Radix.Separator>
>(({ className, ...props }, ref) => (
  <Radix.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-tux-border", className)} {...props} />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

/* ─── Shortcut ─────────────────────────────────────────────────── */
export function DropdownMenuShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("ml-auto pl-4 font-tux-mono text-[11px] text-tux-fg-subtle", className)} {...props} />;
}
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
