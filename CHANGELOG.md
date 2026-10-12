# Changelog

All notable changes to TuxUI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-10-12

### Changed

- **New design language.** Neutral, Linux-minimal look replaces the KDE/Breeze styling: ink primary, hairline borders, flat cards, JetBrains Mono accents and a single Tux-amber brand color. Light and dark palettes tuned separately.
- Tokens are now plain CSS colors (`--tux-bg`, `--tux-fg-muted`, `--tux-border` …) and are registered with Tailwind, so `bg-tux-surface`, `text-tux-fg-muted`, `rounded-tux`, `shadow-tux-lg` work in your own markup. Old `--tux-card`, `--tux-muted-foreground`, etc. were renamed.
- Recommended import order is now `@import "tailwindcss";` then `@import "tuxui/styles";`.
- `Card` is flat by default (`shadow="none"`); `hoverable` tints instead of lifting. `CardFooter` is a tinted action bar.
- `ModalFooter` renders as a full-width action bar at the bottom of the dialog.
- `BreadcrumbSeparator` defaults to a path-style `/`.
- `Spinner` default color is now the foreground color.

### Fixed

- Component styles were missing in consuming apps: Tailwind v4 never scanned `node_modules/tuxui`, so most utilities were not generated. The stylesheet now declares `@source` for the compiled components.
- Animations no longer require `tw-animate-css`; keyframes ship with the stylesheet. Modal open/close no longer fights its centering transform.
- Conditional `useId()` calls (rules-of-hooks violation) in Checkbox, Radio, Switch, Input and Textarea.
- `Input` / `Textarea` dropped the native `required` attribute.
- `Select` chevron never rotated when open.
- `Switch` thumb overshot the track when checked.
- `Tabs` variants rely on context instead of fragile nested arbitrary selectors.
- `Alert` with `dismissible` did nothing unless `onDismiss` removed it; it now hides itself.
- `Button` with `asChild` broke when combined with icons or `loading`; `type` now defaults to `"button"`.
- `ThemeProvider` crashed when localStorage was unavailable; it now also sets `color-scheme`.
- `ThemeToggle` now forwards extra props (e.g. `data-testid`, `className`).

### Added

- `Breadcrumb` `items` prop for data-driven trails.
- `DropdownMenu` alias for `DropdownMenuRoot`.
- `toast.dismiss()` with no argument dismisses all; toasts animate out.
- `Modal` accepts `defaultOpen`, `showClose`, `className`; `Popover` accepts `showClose`, `contentClassName`; `Tooltip` accepts `align`.
- Exported types: `BreadcrumbProps`, `BreadcrumbEntry`, `TabsListProps`, `ToastOptions`.

### Removed

- Unused duplicate `Typography.tsx`.

## [0.1.0] - 2025-07-05

### Added

- Initial release of TuxUI component library
- **Foundation**: `Button`, `Input`, `Textarea`, `Heading`, `Text`
- **Form**: `Select`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `Field`/`FieldLabel`/`FieldControl`/`FieldDescription`
- **Feedback**: `Alert`, `toast`/`Toaster`, `Spinner`, `Badge`
- **Overlay**: `Modal`, `Tooltip`, `Popover`, `DropdownMenu`
- **Layout**: `Card`, `Divider`, `Container`, `Stack`
- **Navigation**: `Tabs`, `Breadcrumb`
- **Theme**: `ThemeProvider`, `useTheme`, `ThemeToggle`
- KDE Plasma Breeze design tokens (light + dark)
- Full TypeScript support
- Radix UI primitives for accessibility
- Tailwind CSS v4 styling
