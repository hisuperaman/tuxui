/**
 * Shared class recipes. Every interactive component pulls from here so
 * focus, fields and floating layers look identical across the library.
 */

/** Keyboard focus indicator — only shown for keyboard navigation. */
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-tux-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-tux-bg";

/** Text-like form controls: Input, Textarea, SelectTrigger. */
export const fieldBase = [
  "w-full min-w-0 rounded-tux border border-tux-border bg-tux-bg text-sm text-tux-fg",
  "shadow-tux-sm outline-none transition-[border-color,box-shadow] duration-150",
  "placeholder:text-tux-fg-subtle",
  "hover:border-tux-border-strong",
  "focus-visible:border-tux-ring focus-visible:ring-3 focus-visible:ring-tux-ring/20",
  "aria-invalid:border-tux-danger aria-invalid:focus-visible:ring-tux-danger/20",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-tux-border",
].join(" ");

/** Floating surfaces: Popover, Select, DropdownMenu. */
export const floatingPanel = [
  "z-50 rounded-tux-lg border border-tux-border bg-tux-overlay text-tux-fg shadow-tux-lg outline-none",
  "data-[state=open]:animate-tux-in data-[state=closed]:animate-tux-out",
].join(" ");

/** Rows inside menus and listboxes. */
export const menuItem = [
  "relative flex h-8 cursor-default select-none items-center gap-2 rounded-tux-sm px-2",
  "text-sm text-tux-fg outline-none transition-colors duration-75",
  "data-[highlighted]:bg-tux-muted",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  "[&_svg]:size-4 [&_svg]:shrink-0",
].join(" ");

/** Label / helper / error text shared by form controls. */
export const labelText = "text-sm font-medium leading-none text-tux-fg";
export const helperText = "text-[13px] leading-snug text-tux-fg-muted";
export const errorText = "text-[13px] leading-snug text-tux-danger";
