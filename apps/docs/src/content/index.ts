import { button, checkbox, field, input, radio, select, switchDoc, textarea } from "./inputs";
import { alert, badge, spinner, toastDoc } from "./feedback";
import { dropdownMenu, modal, popover, tooltip } from "./overlays";
import { breadcrumb, card, divider, stack, tabs, themeToggle, typography } from "./layout";
import type { ComponentDoc, ComponentGroup } from "./types";

export const groups: ComponentGroup[] = ["Inputs", "Feedback", "Overlays", "Layout", "Navigation", "Foundations"];

export const components: ComponentDoc[] = [
  button, input, textarea, select, checkbox, radio, switchDoc, field,
  alert, badge, spinner, toastDoc,
  modal, popover, tooltip, dropdownMenu,
  card, stack, divider,
  tabs, breadcrumb,
  typography, themeToggle,
];

export const componentsByGroup = groups.map((group) => ({
  group,
  items: components.filter((c) => c.group === group),
}));

/** Flat reading order — drives the sidebar and prev/next links. */
export const docPages = [
  { href: "/docs/getting-started", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/components", label: "All components" },
  ...componentsByGroup.flatMap(({ items }) => items.map((c) => ({ href: `/docs/components/${c.slug}`, label: c.name }))),
];

export function findComponent(slug: string) {
  return components.find((c) => c.slug === slug);
}

export type { ComponentDoc } from "./types";
