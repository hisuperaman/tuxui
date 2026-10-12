import React from "react";
import * as Radix from "@radix-ui/react-tabs";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

type TabsVariant = "line" | "pill" | "solid";

const TabsVariantContext = React.createContext<TabsVariant>("line");

export const TabsRoot = Radix.Root;

/* ─── TabsList ─────────────────────────────────────────────────── */
export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof Radix.List> {
  /** line — underline indicator · pill — segmented control · solid — filled active tab */
  variant?: TabsVariant;
}

const listStyles: Record<TabsVariant, string> = {
  line:  "flex w-full gap-1 border-b border-tux-border",
  pill:  "inline-flex gap-0.5 rounded-tux-lg bg-tux-muted p-0.5",
  solid: "inline-flex gap-1",
};

export const TabsList = React.forwardRef<React.ElementRef<typeof Radix.List>, TabsListProps>(
  ({ className, variant = "line", ...props }, ref) => (
    <TabsVariantContext.Provider value={variant}>
      <Radix.List
        ref={ref}
        data-variant={variant}
        className={cn("items-center", listStyles[variant], className)}
        {...props}
      />
    </TabsVariantContext.Provider>
  )
);
TabsList.displayName = "TabsList";

/* ─── TabsTrigger ──────────────────────────────────────────────── */
const triggerStyles: Record<TabsVariant, string> = {
  line: cn(
    "relative -mb-px h-9 px-3 text-tux-fg-muted",
    "after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-transparent",
    "after:transition-colors hover:text-tux-fg",
    "data-[state=active]:text-tux-fg data-[state=active]:after:bg-tux-fg"
  ),
  pill: cn(
    "h-8 rounded-tux px-3 text-tux-fg-muted hover:text-tux-fg",
    "data-[state=active]:bg-tux-bg data-[state=active]:text-tux-fg data-[state=active]:shadow-tux-sm"
  ),
  solid: cn(
    "h-8 rounded-tux px-3 text-tux-fg-muted hover:bg-tux-muted hover:text-tux-fg",
    "data-[state=active]:bg-tux-primary data-[state=active]:text-tux-primary-fg"
  ),
};

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof Radix.Trigger>,
  React.ComponentPropsWithoutRef<typeof Radix.Trigger>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(TabsVariantContext);
  return (
    <Radix.Trigger
      ref={ref}
      className={cn(
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "text-sm font-medium transition-[color,background-color,box-shadow] duration-150",
        "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        focusRing,
        triggerStyles[variant],
        className
      )}
      {...props}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

/* ─── TabsContent ──────────────────────────────────────────────── */
export const TabsContent = React.forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(({ className, ...props }, ref) => (
  <Radix.Content
    ref={ref}
    className={cn("mt-4 rounded-tux data-[state=active]:animate-tux-fade-in", focusRing, className)}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

/* ─── Convenience wrapper ──────────────────────────────────────── */
export interface TabItem {
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface TabsProps extends React.ComponentPropsWithoutRef<typeof Radix.Root> {
  /** Shortcut: render list + panels from data. Omit to compose manually. */
  items?: TabItem[];
  listVariant?: TabsVariant;
}

export function Tabs({ items, children, className, listVariant = "line", ...props }: TabsProps) {
  const defaultValue = props.defaultValue ?? (props.value === undefined ? items?.[0]?.value : undefined);
  return (
    <TabsRoot className={cn("w-full", className)} {...props} defaultValue={defaultValue}>
      {items ? (
        <>
          <TabsList variant={listVariant}>
            {items.map(({ value, label, disabled, icon }) => (
              <TabsTrigger key={value} value={value} disabled={disabled}>
                {icon}
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {items.map(({ value, content }) => (
            <TabsContent key={value} value={value}>
              {content}
            </TabsContent>
          ))}
        </>
      ) : (
        children
      )}
    </TabsRoot>
  );
}
