# tuxui

Minimal, Linux-inspired React components. Quiet surfaces, hairline borders, sharp type — in the spirit of *do one thing well*.

Built on [Radix](https://www.radix-ui.com/primitives) primitives and styled with Tailwind CSS v4.

[![npm](https://img.shields.io/npm/v/tuxui.svg)](https://www.npmjs.com/package/tuxui)
[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](./LICENSE)

## Install

```bash
npm install tuxui
```

Requires `react >= 18` and `tailwindcss >= 4`.

## Setup

**1. Styles** — import after Tailwind in your main stylesheet:

```css
@import "tailwindcss";
@import "tuxui/styles";
```

That's all the configuration there is. The stylesheet registers the design tokens, wires the `dark:` variant, and tells Tailwind to scan the compiled components (Tailwind v4 skips `node_modules` by default).

**2. Theme** — wrap your app once:

```tsx
import { ThemeProvider, Toaster } from "tuxui";

<ThemeProvider defaultTheme="system">
  <App />
  <Toaster />
</ThemeProvider>
```

## Use

```tsx
import { Button, Card, CardContent, CardFooter, Switch } from "tuxui";

export function PowerSettings() {
  return (
    <Card>
      <CardContent>
        <Switch label="Suspend when lid closes" defaultChecked />
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="sm">Apply</Button>
      </CardFooter>
    </Card>
  );
}
```

## Components

| Group | Components |
| --- | --- |
| Inputs | `Button` `Input` `Textarea` `Select` `Checkbox` `RadioGroup`/`Radio` `Switch` `Field` |
| Feedback | `Alert` `Badge` `Spinner` `toast` / `Toaster` |
| Overlays | `Modal` `Popover` `Tooltip` `DropdownMenu` |
| Layout | `Card` `Container` `Stack` `Divider` |
| Navigation | `Tabs` `Breadcrumb` |
| Foundations | `Heading` `Text` `ThemeProvider` `useTheme` `ThemeToggle` `cn` |

## Theming

Every color, radius and shadow is a CSS variable, also exposed as Tailwind utilities (`bg-tux-surface`, `text-tux-fg-muted`, `rounded-tux`, `shadow-tux-lg`). Override after the import:

```css
:root {
  --tux-primary: #2563eb;
  --tux-primary-hover: #1d4ed8;
  --tux-primary-fg: #ffffff;
  --tux-radius: 8px;
}
.dark {
  --tux-primary: #60a5fa;
  --tux-primary-fg: #09090b;
}
```

Dark values apply under `.dark` or `[data-theme="dark"]`.

## License

MIT
