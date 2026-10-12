import type React from "react";
import type { Language } from "@/lib/highlight";

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface PropsTableDef {
  /** Component name, when a page documents several parts. */
  title?: string;
  rows: PropRow[];
}

export interface Example {
  title: string;
  description?: string;
  code: string;
  lang?: Language;
  Preview: React.ComponentType;
  /** Preview alignment. @default "center" */
  align?: "center" | "start";
}

export type ComponentGroup = "Inputs" | "Feedback" | "Overlays" | "Layout" | "Navigation" | "Foundations";

export interface ComponentDoc {
  slug: string;
  name: string;
  group: ComponentGroup;
  description: string;
  /** Radix primitive this builds on, if any. */
  radix?: string;
  /** Named exports to import. */
  exports: string[];
  examples: Example[];
  props?: PropsTableDef[];
  notes?: string[];
}
