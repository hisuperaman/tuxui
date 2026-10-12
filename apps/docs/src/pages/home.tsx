import React from "react";
import { Link } from "wouter";
import {
  Badge,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  cn,
  toast,
} from "tuxui";
import {
  ArrowRight,
  Battery,
  Keyboard,
  Layers,
  Minus,
  Moon,
  Palette,
  Square,
  Sparkles,
  Terminal,
  Wifi,
  X,
  Feather,
  Accessibility,
} from "lucide-react";
import { CodeBlock, CopyButton } from "@/components/CodeBlock";
import { LogoMark } from "@/components/Logo";
import { components } from "@/content";
import { REPO_URL, VERSION } from "@/lib/site";

/* ─── Hero demo: a settings window built from TuxUI ─────────── */
function WindowControl({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span
      aria-label={label}
      className="flex size-5 items-center justify-center rounded-full bg-tux-muted text-tux-fg-muted [&_svg]:size-3"
    >
      {children}
    </span>
  );
}

function SettingsWindow() {
  const [section, setSection] = React.useState("appearance");
  const nav = [
    { id: "appearance", label: "Appearance", Icon: Palette },
    { id: "network", label: "Network", Icon: Wifi },
    { id: "power", label: "Power", Icon: Battery },
    { id: "keyboard", label: "Keyboard", Icon: Keyboard },
  ];

  return (
    <div className="overflow-hidden rounded-tux-xl border border-tux-border bg-tux-surface shadow-tux-lg">
      {/* Title bar */}
      <div className="relative flex h-10 items-center justify-between border-b border-tux-border bg-tux-bg-subtle px-3">
        <span className="font-tux-mono text-xs text-tux-fg-subtle">tux@laptop: settings</span>
        <div className="flex items-center gap-1.5" aria-hidden>
          <WindowControl label="Minimize"><Minus /></WindowControl>
          <WindowControl label="Maximize"><Square /></WindowControl>
          <WindowControl label="Close"><X /></WindowControl>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <nav className="hidden w-44 shrink-0 flex-col gap-px border-r border-tux-border p-2 sm:flex">
          {nav.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={cn(
                "flex h-8 items-center gap-2.5 rounded-tux px-2.5 text-left text-[13px] transition-colors",
                section === id ? "bg-tux-muted font-medium text-tux-fg" : "text-tux-fg-muted hover:bg-tux-muted/60 hover:text-tux-fg"
              )}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>

        {/* Panel */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-col gap-5 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] font-semibold tracking-[-0.01em]">Appearance</p>
              <Tabs defaultValue="dark" className="w-auto">
                <TabsList variant="pill">
                  <TabsTrigger value="light" className="h-7 px-2.5 text-xs">Light</TabsTrigger>
                  <TabsTrigger value="dark" className="h-7 px-2.5 text-xs">Dark</TabsTrigger>
                  <TabsTrigger value="auto" className="h-7 px-2.5 text-xs">Auto</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="divide-y divide-tux-border rounded-tux-lg border border-tux-border">
              <div className="px-4 py-3">
                <Switch labelPosition="left" label="Night light" helperText="Warmer colors after sunset" defaultChecked />
              </div>
              <div className="px-4 py-3">
                <Switch labelPosition="left" label="Reduce motion" helperText="Minimise animations" />
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <div>
                  <p className="text-sm leading-5">Interface font</p>
                  <p className="text-[13px] text-tux-fg-muted">Used across all apps</p>
                </div>
                <Select defaultValue="inter">
                  <SelectTrigger className="h-8 w-32 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="cantarell">Cantarell</SelectItem>
                    <SelectItem value="ubuntu">Ubuntu</SelectItem>
                    <SelectItem value="noto">Noto Sans</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-tux-border bg-tux-bg-subtle px-5 py-3">
            <Badge variant="success" dot size="sm">
              saved
            </Badge>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost">
                Reset
              </Button>
              <Button size="sm" onClick={() => toast.success("Settings applied", { description: "~/.config/tuxui/settings.toml" })}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Sections ────────────────────────────────────────────────── */
const features = [
  { Icon: Feather, title: "Quiet by default", desc: "Neutral surfaces, hairline borders and a single ink color. The interface steps back so your content can lead." },
  { Icon: Accessibility, title: "Accessible primitives", desc: "Radix underneath: focus management, keyboard navigation and ARIA wiring handled for you." },
  { Icon: Moon, title: "Dark mode, tuned", desc: "A dark palette designed on its own terms — not inverted. Follows the OS, remembers the user." },
  { Icon: Layers, title: "Tailwind v4 native", desc: "Tokens become utilities: bg-tux-surface, rounded-tux. Override any of them with a CSS variable." },
  { Icon: Terminal, title: "One import", desc: "Add tuxui/styles after Tailwind. Class scanning, dark variant and animations are wired automatically." },
  { Icon: Sparkles, title: "Small API surface", desc: "Props you'd guess. Shortcuts for the common case, composable parts when you need control." },
];

const sample = `import { Button, Card, CardContent, CardFooter, Switch } from "tuxui";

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
}`;

export function Home() {
  return (
    <div className="flex w-full flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-tux-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--tux-border)_1px,transparent_1px),linear-gradient(90deg,var(--tux-border)_1px,transparent_1px)] [background-size:48px_48px] opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24">
          <div className="flex min-w-0 flex-col items-start">
            <Link
              href="/docs/getting-started"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-tux-border bg-tux-bg py-1 pl-1 pr-3 text-xs text-tux-fg-muted transition-colors hover:border-tux-border-strong hover:text-tux-fg"
            >
              <span className="rounded-full bg-tux-muted px-2 py-0.5 font-tux-mono text-[11px] text-tux-fg">v{VERSION}</span>
              A cleaner, quieter redesign
              <ArrowRight size={12} />
            </Link>

            <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.04em] text-tux-fg sm:text-6xl">
              React components,
              <br />
              <span className="text-tux-fg-subtle">minus the noise.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-tux-fg-muted sm:text-[17px]">
              TuxUI brings the calm of a well-configured Linux desktop to the web. Minimal, accessible components on Radix and
              Tailwind CSS v4 — in the spirit of <span className="whitespace-nowrap font-tux-mono text-[15px] text-tux-fg">do one thing well</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" rightIcon={<ArrowRight />}>
                <Link href="/docs/getting-started">Get started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/docs/components">Browse components</Link>
              </Button>
            </div>

            <div className="mt-6 flex h-10 items-center gap-3 rounded-tux-lg border border-tux-border bg-tux-bg-subtle pl-3.5 pr-1.5 font-tux-mono text-[13px]">
              <span className="select-none text-tux-fg-subtle">$</span>
              <span className="text-tux-fg">npm install tuxui</span>
              <CopyButton text="npm install tuxui" />
            </div>
          </div>

          <div className="min-w-0">
            <SettingsWindow />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-tux-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-12 max-w-xl">
            <p className="mb-3 font-tux-mono text-xs text-tux-fg-subtle">// philosophy</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Minimal is a feature.</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-tux-fg-muted">
              No gradients, no glow, no ten shades of blue. Just the parts you need, built carefully.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-tux-xl border border-tux-border bg-tux-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ Icon, title, desc }) => (
              <div key={title} className="flex flex-col gap-3 bg-tux-bg p-6">
                <Icon size={18} className="text-tux-fg-muted" strokeWidth={1.75} />
                <p className="text-sm font-medium text-tux-fg">{title}</p>
                <p className="text-sm leading-relaxed text-tux-fg-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code + ls */}
      <section className="border-b border-tux-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col">
            <p className="mb-3 font-tux-mono text-xs text-tux-fg-subtle">// usage</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Reads like it renders.</h2>
            <p className="mb-6 mt-3 text-[15px] leading-relaxed text-tux-fg-muted">
              Sensible defaults mean short markup. Everything takes <code className="prose-code">className</code> when you need
              to adjust.
            </p>
            <CodeBlock code={sample} title="PowerSettings.tsx" className="[&_pre]:text-[12.5px]" />
          </div>

          <div className="flex min-w-0 flex-col">
            <p className="mb-3 font-tux-mono text-xs text-tux-fg-subtle">// inventory</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">{components.length} components.</h2>
            <p className="mb-6 mt-3 text-[15px] leading-relaxed text-tux-fg-muted">
              The everyday set for settings screens, dashboards and tools.
            </p>
            <div className="rounded-tux-lg border border-tux-border bg-tux-bg-subtle p-4 font-tux-mono text-[13px]">
              <p className="mb-3 text-tux-fg-muted">
                <span className="select-none text-tux-fg-subtle">$ </span>ls tuxui/components
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3">
                {components.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/docs/components/${c.slug}`}
                    className="truncate text-tux-fg transition-colors hover:text-tux-brand"
                  >
                    {c.slug}
                  </Link>
                ))}
              </div>
              <p className="mt-3 flex items-center text-tux-fg-muted">
                <span className="select-none text-tux-fg-subtle">$&nbsp;</span>
                <span className="cursor-blink inline-block h-4 w-2 bg-tux-brand" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 text-sm text-tux-fg-muted">
            <LogoMark className="size-5" />
            <span>TuxUI — MIT licensed.</span>
          </div>
          <div className="flex gap-5 text-sm text-tux-fg-muted">
            <Link href="/docs/getting-started" className="hover:text-tux-fg">Docs</Link>
            <Link href="/docs/components" className="hover:text-tux-fg">Components</Link>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-tux-fg">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
