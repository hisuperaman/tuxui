import { Alert, Badge, Button, Spinner, toast } from "tuxui";
import { GitBranch } from "lucide-react";
import type { ComponentDoc } from "./types";

/* ─── Alert ────────────────────────────────────────────────────── */
export const alert: ComponentDoc = {
  slug: "alert",
  name: "Alert",
  group: "Feedback",
  description: "Inline, persistent message about the current context.",
  exports: ["Alert"],
  examples: [
    {
      title: "Variants",
      code: `<Alert title="Heads up">Kernel 6.12 is available.</Alert>
<Alert variant="info" title="Reboot required">Updates apply on next boot.</Alert>
<Alert variant="success" title="Backup complete">412 files synced to /mnt/backup.</Alert>
<Alert variant="warning" title="Low disk space">Only 1.2 GB left on /home.</Alert>
<Alert variant="destructive" title="Build failed">make: *** [all] Error 2</Alert>`,
      Preview: () => (
        <div className="flex w-full max-w-lg flex-col gap-3">
          <Alert title="Heads up">Kernel 6.12 is available.</Alert>
          <Alert variant="info" title="Reboot required">
            Updates apply on next boot.
          </Alert>
          <Alert variant="success" title="Backup complete">
            412 files synced to /mnt/backup.
          </Alert>
          <Alert variant="warning" title="Low disk space">
            Only 1.2 GB left on /home.
          </Alert>
          <Alert variant="destructive" title="Build failed">
            make: *** [all] Error 2
          </Alert>
        </div>
      ),
    },
    {
      title: "Dismissible",
      description: "Hides itself when closed; `onDismiss` lets you persist the choice.",
      code: `<Alert variant="info" dismissible onDismiss={() => save("tip-hidden")}>
  Press Super to open the launcher.
</Alert>`,
      Preview: () => (
        <div className="w-full max-w-lg">
          <Alert variant="info" dismissible>
            Press Super to open the launcher.
          </Alert>
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "variant", type: `"default" | "info" | "success" | "warning" | "destructive"`, default: `"default"`, description: "Color and icon." },
        { name: "title", type: "ReactNode", description: "Bold first line." },
        { name: "icon", type: "ReactNode | null", description: "Override the icon, or pass null to hide it." },
        { name: "dismissible", type: "boolean", default: "false", description: "Adds a close button." },
        { name: "onDismiss", type: "() => void", description: "Called when the close button is pressed." },
      ],
    },
  ],
  notes: ["Warning and destructive alerts use `role=\"alert\"`; the rest use `role=\"status\"` so screen readers aren't interrupted."],
};

/* ─── Badge ────────────────────────────────────────────────────── */
export const badge: ComponentDoc = {
  slug: "badge",
  name: "Badge",
  group: "Feedback",
  description: "Compact label for status, versions and counts.",
  exports: ["Badge", "badgeVariants"],
  examples: [
    {
      title: "Variants",
      code: `<Badge>default</Badge>
<Badge variant="primary">primary</Badge>
<Badge variant="secondary">secondary</Badge>
<Badge variant="outline">outline</Badge>
<Badge variant="success">success</Badge>
<Badge variant="warning">warning</Badge>
<Badge variant="destructive">destructive</Badge>
<Badge variant="info">info</Badge>`,
      Preview: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge>default</Badge>
          <Badge variant="primary">primary</Badge>
          <Badge variant="secondary">secondary</Badge>
          <Badge variant="outline">outline</Badge>
          <Badge variant="success">success</Badge>
          <Badge variant="warning">warning</Badge>
          <Badge variant="destructive">destructive</Badge>
          <Badge variant="info">info</Badge>
        </div>
      ),
    },
    {
      title: "Dot, icon and sizes",
      code: `<Badge variant="success" dot>running</Badge>
<Badge variant="destructive" dot>failed</Badge>
<Badge variant="outline" icon={<GitBranch />}>main</Badge>
<Badge size="sm">v0.2.0</Badge>
<Badge size="lg">stable</Badge>`,
      Preview: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="success" dot>
            running
          </Badge>
          <Badge variant="destructive" dot>
            failed
          </Badge>
          <Badge variant="outline" icon={<GitBranch />}>
            main
          </Badge>
          <Badge size="sm">v0.2.0</Badge>
          <Badge size="lg">stable</Badge>
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "variant", type: `"default" | "primary" | "secondary" | "outline" | "success" | "warning" | "destructive" | "info" | "muted"`, default: `"default"`, description: "Color scheme." },
        { name: "size", type: `"xs" | "sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size." },
        { name: "dot", type: "boolean", description: "Leading status dot in the current color." },
        { name: "icon", type: "ReactNode", description: "Leading icon (ignored when dot is set)." },
      ],
    },
  ],
};

/* ─── Spinner ──────────────────────────────────────────────────── */
export const spinner: ComponentDoc = {
  slug: "spinner",
  name: "Spinner",
  group: "Feedback",
  description: "Indeterminate progress indicator with an accessible label.",
  exports: ["Spinner"],
  examples: [
    {
      title: "Sizes and colors",
      code: `<Spinner size="xs" />
<Spinner size="sm" />
<Spinner />
<Spinner size="lg" color="muted" />
<Spinner size="xl" color="success" label="Syncing" />`,
      Preview: () => (
        <div className="flex items-center gap-6">
          <Spinner size="xs" />
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" color="muted" />
          <Spinner size="xl" color="success" label="Syncing" />
        </div>
      ),
    },
    {
      title: "Inline",
      code: `<p className="flex items-center gap-2 text-sm text-tux-fg-muted">
  <Spinner size="sm" color="inherit" /> Resolving dependencies…
</p>`,
      Preview: () => (
        <p className="flex items-center gap-2 text-sm text-tux-fg-muted">
          <Spinner size="sm" color="inherit" /> Resolving dependencies…
        </p>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl"`, default: `"md"`, description: "12px to 32px." },
        { name: "color", type: `"default" | "primary" | "muted" | "destructive" | "success" | "white" | "inherit"`, default: `"default"`, description: "Stroke color." },
        { name: "label", type: "string", default: `"Loading…"`, description: "Accessible name (role=status)." },
      ],
    },
  ],
};

/* ─── Toast ────────────────────────────────────────────────────── */
export const toastDoc: ComponentDoc = {
  slug: "toast",
  name: "Toast",
  group: "Feedback",
  description: "Short-lived notifications. Call toast() from anywhere — no hooks or context.",
  exports: ["toast", "Toaster"],
  examples: [
    {
      title: "Variants",
      code: `toast("Clipboard synced", { description: "Copied from tux-desktop." });
toast.success("Package installed", { description: "ripgrep 14.1.0" });
toast.info("Update available", { description: "Restart to apply." });
toast.warning("Battery at 10%");
toast.error("Mount failed", { description: "/dev/sdb1: wrong fs type" });`,
      Preview: () => (
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" size="sm" onClick={() => toast("Clipboard synced", { description: "Copied from tux-desktop." })}>
            Default
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.success("Package installed", { description: "ripgrep 14.1.0" })}>
            Success
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.info("Update available", { description: "Restart to apply." })}>
            Info
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.warning("Battery at 10%")}>
            Warning
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.error("Mount failed", { description: "/dev/sdb1: wrong fs type" })}>
            Error
          </Button>
        </div>
      ),
    },
    {
      title: "With an action",
      code: `toast("File moved to trash", {
  action: { label: "Undo", onClick: () => restore() },
  duration: 6000,
});`,
      Preview: () => (
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast("File moved to trash", {
              action: { label: "Undo", onClick: () => toast.success("Restored") },
              duration: 6000,
            })
          }
        >
          Delete file
        </Button>
      ),
    },
    {
      title: "Setup",
      description: "Mount one Toaster near the root of your app.",
      code: `import { Toaster } from "tuxui";

export function App() {
  return (
    <ThemeProvider>
      <Routes />
      <Toaster position="bottom-right" />
    </ThemeProvider>
  );
}`,
      Preview: () => <p className="text-sm text-tux-fg-muted">This site already mounts a Toaster — try the examples above.</p>,
    },
  ],
  props: [
    {
      title: "toast(title, options?)",
      rows: [
        { name: "description", type: "string", description: "Second line." },
        { name: "variant", type: `"default" | "success" | "info" | "warning" | "destructive"`, description: "Or use toast.success / .info / .warning / .error." },
        { name: "duration", type: "number", default: "4000", description: "Milliseconds. 0 keeps it open until dismissed." },
        { name: "action", type: "{ label: string; onClick: () => void }", description: "Inline action button. Dismisses the toast when clicked." },
      ],
    },
    {
      title: "Helpers",
      rows: [
        { name: "toast.dismiss(id?)", type: "(id?: string) => void", description: "Dismiss one toast, or all when called without an id." },
        { name: "return value", type: "string", description: "Every toast call returns its id." },
      ],
    },
    {
      title: "Toaster",
      rows: [
        { name: "position", type: `"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"`, default: `"bottom-right"`, description: "Screen corner." },
      ],
    },
  ],
};
