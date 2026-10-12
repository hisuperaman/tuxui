# TuxUI Monorepo

Minimal, Linux-inspired React components — quiet surfaces, sharp type. Built on Radix and Tailwind CSS v4.

```
tuxui-monorepo/
├── packages/
│   └── tuxui/          ← npm-publishable library
└── apps/
    └── docs/           ← documentation site (Vite + React)
```

---

## Requirements

| Tool | Version |
|------|---------|
| Node.js | ≥ 18 |
| pnpm | ≥ 8 |

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

---

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Build the library

```bash
pnpm build
```

This compiles `packages/tuxui` → `packages/tuxui/dist/` (ESM + CJS + `.d.ts` + CSS).

### 3. Run the docs site

```bash
pnpm dev:docs
```

Opens the documentation app at **http://localhost:5173**.

---

## All Scripts

Run from the **repo root**:

| Command | What it does |
|---------|-------------|
| `pnpm install` | Install all workspace dependencies |
| `pnpm build` | Build the `tuxui` library |
| `pnpm dev:docs` | Start the docs dev server (http://localhost:5173) |
| `pnpm build:docs` | Typecheck + production build of the docs site |
| `pnpm typecheck` | Build the library, then run `tsc --noEmit` across all packages |

Run inside a specific package:

```bash
# library only
pnpm --filter tuxui run build
pnpm --filter tuxui run dev        # watch mode

# docs only
pnpm --filter @tuxui/docs run dev
pnpm --filter @tuxui/docs run build
```

---

## Using TuxUI in Your App

### Install

```bash
npm install tuxui
```

### Import styles

In your root CSS file (e.g. `src/index.css`), after Tailwind:

```css
@import "tailwindcss";
@import "tuxui/styles";
```

No Tailwind `@source` or content config is needed — the TuxUI stylesheet points Tailwind at its own compiled components.

### Wrap with ThemeProvider

```tsx
import { ThemeProvider } from "tuxui";

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <YourApp />
    </ThemeProvider>
  );
}
```

### Use components

```tsx
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "tuxui";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello TuxUI</CardTitle>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button variant="primary">Primary</Button>
        <Badge variant="success">Active</Badge>
      </CardContent>
    </Card>
  );
}
```

### Peer dependencies

TuxUI requires these as peer dependencies in your project:

```bash
npm install react react-dom tailwindcss
```

Radix primitives, `lucide-react`, `clsx`, `tailwind-merge` and `class-variance-authority` are regular dependencies and install automatically.

---

## Publishing to npm

### One-time setup

1. Create an npm account at https://www.npmjs.com
2. Log in: `npm login`
3. Update `repository.url` in `packages/tuxui/package.json`

### Publish manually

```bash
pnpm build                              # build first
pnpm --filter tuxui publish --access public
```

### Publish via GitHub Actions (automated)

The repo includes `.github/workflows/publish.yml`. It triggers on a git tag:

```bash
git tag tuxui@0.2.0
git push origin tuxui@0.2.0
```

Add your `NPM_TOKEN` as a GitHub Actions secret in **Settings → Secrets → Actions**.

---

## Project Structure

```
tuxui-monorepo/
├── .github/
│   └── workflows/
│       ├── ci.yml          ← typecheck + build on PRs
│       └── publish.yml     ← publish to npm on tuxui@* tags
│
├── packages/
│   └── tuxui/
│       ├── src/
│       │   ├── components/ ← Alert, Badge, Button, Card … (23 components)
│       │   ├── theme/      ← ThemeProvider, useTheme
│       │   ├── utils/      ← cn() + shared class recipes (styles.ts)
│       │   ├── index.ts    ← public exports
│       │   └── tuxui.css   ← tokens (light + dark), Tailwind theme, animations
│       ├── dist/           ← built output (git-ignored)
│       ├── tsup.config.ts  ← build config (ESM + CJS + dts)
│       └── package.json
│
├── apps/
│   └── docs/
│       ├── src/
│       │   ├── content/    ← per-component docs: examples, code, props
│       │   ├── pages/      ← Home, Installation, Theming, Components
│       │   ├── components/ ← TopNav, DocsLayout, CodeBlock, Example
│       │   └── index.css   ← imports tailwindcss + tuxui/styles
│       └── vite.config.ts
│
├── tsconfig.base.json      ← shared TypeScript config
├── pnpm-workspace.yaml
└── package.json
```

---

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Primary, secondary, outline, ghost, destructive, link variants |
| `Input` / `Textarea` | Form text inputs |
| `Select` | Dropdown select via Radix UI |
| `Checkbox` / `Radio` / `Switch` | Toggle controls |
| `Field` | Label + control + description wrapper |
| `Badge` | Status labels |
| `Alert` | Contextual messages (info, success, warning, destructive) |
| `Spinner` | Loading indicator |
| `Card` | Surface container with header/content/footer |
| `Modal` | Dialog via Radix UI |
| `Popover` | Floating content anchor |
| `Tooltip` | Hover hints |
| `DropdownMenu` | Radix-powered menu |
| `Tabs` | Tab panel navigation |
| `Breadcrumb` | Path-style navigation trail (data-driven or composed) |
| `Stack` | Flex layout helper |
| `Container` | Max-width wrapper |
| `Divider` | Horizontal, vertical or labelled separator |
| `Heading` / `Text` | Typography primitives |
| `ThemeToggle` | Light/dark mode button |
| `ThemeProvider` | Theme context + system sync |
| `toast` | Imperative toast notifications |
| `Toaster` | Toast renderer (place in app root) |

---

## License

MIT — see [LICENSE](./LICENSE).
