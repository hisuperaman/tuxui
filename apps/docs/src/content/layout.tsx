import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Divider,
  Heading,
  Input,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  ThemeToggle,
} from "tuxui";
import { ChevronRight, Cpu, HardDrive, MemoryStick } from "lucide-react";
import type { ComponentDoc } from "./types";

/* ─── Card ─────────────────────────────────────────────────────── */
export const card: ComponentDoc = {
  slug: "card",
  name: "Card",
  group: "Layout",
  description: "Bordered surface for grouping related content, with an optional tinted footer bar.",
  exports: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent", "CardFooter"],
  examples: [
    {
      title: "With footer",
      code: `<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Hostname</CardTitle>
    <CardDescription>How this machine appears on the network.</CardDescription>
  </CardHeader>
  <CardContent>
    <Input defaultValue="tux-laptop" />
  </CardContent>
  <CardFooter className="justify-between">
    <span className="text-[13px] text-tux-fg-muted">Max 63 characters.</span>
    <Button size="sm">Save</Button>
  </CardFooter>
</Card>`,
      Preview: () => (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Hostname</CardTitle>
            <CardDescription>How this machine appears on the network.</CardDescription>
          </CardHeader>
          <CardContent>
            <Input defaultValue="tux-laptop" />
          </CardContent>
          <CardFooter className="justify-between">
            <span className="text-[13px] text-tux-fg-muted">Max 63 characters.</span>
            <Button size="sm">Save</Button>
          </CardFooter>
        </Card>
      ),
    },
    {
      title: "Stats",
      code: `<Card hoverable>
  <CardContent>
    <div className="flex items-center justify-between text-tux-fg-muted">
      <span className="text-[13px]">CPU</span>
      <Cpu size={16} />
    </div>
    <p className="mt-2 font-tux-mono text-2xl font-semibold">23%</p>
  </CardContent>
</Card>`,
      Preview: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: "CPU", value: "23%", Icon: Cpu },
            { label: "Memory", value: "6.1 GB", Icon: MemoryStick },
            { label: "Disk", value: "412 GB", Icon: HardDrive },
          ].map(({ label, value, Icon }) => (
            <Card key={label} hoverable>
              <CardContent>
                <div className="flex items-center justify-between text-tux-fg-muted">
                  <span className="text-[13px]">{label}</span>
                  <Icon size={16} />
                </div>
                <p className="mt-2 font-tux-mono text-2xl font-semibold tracking-tight">{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ),
    },
  ],
  props: [
    {
      title: "Card",
      rows: [
        { name: "hoverable", type: "boolean", default: "false", description: "Hover border and tint — for clickable cards." },
        { name: "bordered", type: "boolean", default: "true", description: "Show the 1px border." },
        { name: "shadow", type: `"none" | "xs" | "sm" | "md" | "lg"`, default: `"none"`, description: "Elevation. Flat by default." },
      ],
    },
  ],
};

/* ─── Container & Stack ────────────────────────────────────────── */
export const stack: ComponentDoc = {
  slug: "container-stack",
  name: "Container & Stack",
  group: "Layout",
  description: "Layout helpers. Container centers content at a max width; Stack is a flexbox with tokenised gaps.",
  exports: ["Container", "Stack"],
  examples: [
    {
      title: "Stack",
      code: `<Stack direction="row" align="center" justify="between" spacing="sm">
  <Badge variant="outline">left</Badge>
  <Badge variant="outline">middle</Badge>
  <Badge variant="outline">right</Badge>
</Stack>`,
      Preview: () => (
        <div className="w-full max-w-md rounded-tux border border-dashed border-tux-border-strong p-3">
          <Stack direction="row" align="center" justify="between" spacing="sm">
            <Badge variant="outline">left</Badge>
            <Badge variant="outline">middle</Badge>
            <Badge variant="outline">right</Badge>
          </Stack>
        </div>
      ),
    },
    {
      title: "Container",
      code: `<Container size="md">
  {/* max-w-3xl, centered, responsive horizontal padding */}
</Container>`,
      Preview: () => (
        <div className="w-full rounded-tux border border-dashed border-tux-border-strong py-3">
          <div className="mx-auto max-w-xs rounded-tux-sm bg-tux-muted py-2 text-center font-tux-mono text-xs text-tux-fg-muted">
            Container
          </div>
        </div>
      ),
    },
  ],
  props: [
    {
      title: "Stack",
      rows: [
        { name: "direction", type: `"row" | "col" | "row-reverse" | "col-reverse"`, default: `"col"`, description: "Flex direction." },
        { name: "spacing", type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"`, default: `"md"`, description: "Gap: 0, 4, 8, 16, 24, 32, 48px." },
        { name: "align", type: `"start" | "center" | "end" | "stretch" | "baseline"`, default: `"start"`, description: "align-items." },
        { name: "justify", type: `"start" | "center" | "end" | "between" | "around" | "evenly"`, default: `"start"`, description: "justify-content." },
        { name: "wrap", type: "boolean", default: "false", description: "flex-wrap." },
        { name: "as", type: `"div" | "section" | "ul" | …`, default: `"div"`, description: "Rendered element." },
      ],
    },
    {
      title: "Container",
      rows: [{ name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "full"`, default: `"lg"`, description: "Max width (sm 576px → xl 1280px)." }],
    },
  ],
};

/* ─── Divider ──────────────────────────────────────────────────── */
export const divider: ComponentDoc = {
  slug: "divider",
  name: "Divider",
  group: "Layout",
  description: "Hairline separator — horizontal, vertical or with a label.",
  exports: ["Divider"],
  examples: [
    {
      title: "Horizontal and labelled",
      code: `<Divider />
<Divider label="or" />`,
      Preview: () => (
        <div className="flex w-full max-w-sm flex-col gap-6">
          <Divider />
          <Divider label="or" />
        </div>
      ),
    },
    {
      title: "Vertical",
      code: `<div className="flex h-5 items-center gap-3 text-sm">
  <span>main</span>
  <Divider orientation="vertical" />
  <span>3 commits ahead</span>
  <Divider orientation="vertical" />
  <span>clean</span>
</div>`,
      Preview: () => (
        <div className="flex h-5 items-center gap-3 font-tux-mono text-[13px] text-tux-fg-muted">
          <span>main</span>
          <Divider orientation="vertical" />
          <span>3 commits ahead</span>
          <Divider orientation="vertical" />
          <span>clean</span>
        </div>
      ),
    },
  ],
  props: [
    {
      rows: [
        { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "Vertical stretches to the parent's height." },
        { name: "label", type: "ReactNode", description: "Centered text (horizontal only)." },
      ],
    },
  ],
};

/* ─── Tabs ─────────────────────────────────────────────────────── */
export const tabs: ComponentDoc = {
  slug: "tabs",
  name: "Tabs",
  group: "Navigation",
  description: "Switch between views in the same context. Three list styles.",
  radix: "Tabs",
  exports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
  examples: [
    {
      title: "Line",
      code: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="logs">Logs</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="logs">…</TabsContent>
  <TabsContent value="settings">…</TabsContent>
</Tabs>`,
      align: "start",
      Preview: () => (
        <Tabs defaultValue="overview" className="max-w-md">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Text size="sm" muted>
              nginx.service — active (running) since 09:14.
            </Text>
          </TabsContent>
          <TabsContent value="logs">
            <pre className="font-tux-mono text-xs leading-relaxed text-tux-fg-muted">
              {"09:14:02 Started nginx.service\n09:14:02 Listening on :443"}
            </pre>
          </TabsContent>
          <TabsContent value="settings">
            <Switch label="Start on boot" defaultChecked />
          </TabsContent>
        </Tabs>
      ),
    },
    {
      title: "Pill",
      description: "A segmented control. Good for toggling views or filters.",
      code: `<Tabs defaultValue="week">
  <TabsList variant="pill">
    <TabsTrigger value="day">Day</TabsTrigger>
    <TabsTrigger value="week">Week</TabsTrigger>
    <TabsTrigger value="month">Month</TabsTrigger>
  </TabsList>
</Tabs>`,
      Preview: () => (
        <Tabs defaultValue="week" className="w-auto">
          <TabsList variant="pill">
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
        </Tabs>
      ),
    },
    {
      title: "Solid, from data",
      description: "Pass `items` to skip the boilerplate.",
      code: `<Tabs
  listVariant="solid"
  items={[
    { value: "all", label: "All", content: <p>All packages</p> },
    { value: "installed", label: "Installed", content: <p>Installed packages</p> },
    { value: "updates", label: "Updates", content: <p>3 updates</p> },
  ]}
/>`,
      align: "start",
      Preview: () => (
        <Tabs
          listVariant="solid"
          className="max-w-md"
          items={[
            { value: "all", label: "All", content: <Text size="sm" muted>1,284 packages available.</Text> },
            { value: "installed", label: "Installed", content: <Text size="sm" muted>312 packages installed.</Text> },
            { value: "updates", label: "Updates", content: <Text size="sm" muted>3 updates ready.</Text> },
          ]}
        />
      ),
    },
  ],
  props: [
    {
      title: "Tabs",
      rows: [
        { name: "items", type: "TabItem[]", description: "Render list and panels from { value, label, content, icon?, disabled? }." },
        { name: "listVariant", type: `"line" | "pill" | "solid"`, default: `"line"`, description: "Style when using items." },
        { name: "value / defaultValue", type: "string", description: "Active tab. With items, defaults to the first." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called when the tab changes." },
      ],
    },
    {
      title: "TabsList",
      rows: [{ name: "variant", type: `"line" | "pill" | "solid"`, default: `"line"`, description: "Visual style — triggers inherit it." }],
    },
  ],
};

/* ─── Breadcrumb ───────────────────────────────────────────────── */
export const breadcrumb: ComponentDoc = {
  slug: "breadcrumb",
  name: "Breadcrumb",
  group: "Navigation",
  description: "Where you are in a hierarchy. Uses a path-style slash by default.",
  exports: [
    "Breadcrumb",
    "BreadcrumbList",
    "BreadcrumbItem",
    "BreadcrumbLink",
    "BreadcrumbPage",
    "BreadcrumbSeparator",
    "BreadcrumbEllipsis",
  ],
  examples: [
    {
      title: "From data",
      code: `<Breadcrumb
  items={[
    { label: "home", href: "/" },
    { label: "projects", href: "/projects" },
    { label: "tuxui" },
  ]}
/>`,
      Preview: () => (
        <Breadcrumb
          className="font-tux-mono"
          items={[
            { label: "home", href: "#" },
            { label: "projects", href: "#" },
            { label: "tuxui" },
          ]}
        />
      ),
    },
    {
      title: "Composed",
      code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/settings">Settings</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator><ChevronRight /></BreadcrumbSeparator>
    <BreadcrumbItem>
      <BreadcrumbLink href="/settings/appearance">Appearance</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator><ChevronRight /></BreadcrumbSeparator>
    <BreadcrumbItem>
      <BreadcrumbPage>Fonts</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      Preview: () => (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Settings</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Appearance</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Fonts</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ),
    },
  ],
  props: [
    {
      title: "Breadcrumb",
      rows: [
        { name: "items", type: "{ label: ReactNode; href?: string }[]", description: "Render the trail from data. The last item is the current page." },
        { name: "separator", type: "ReactNode", default: `"/"`, description: "Custom separator when using items." },
      ],
    },
  ],
};

/* ─── Typography ───────────────────────────────────────────────── */
export const typography: ComponentDoc = {
  slug: "typography",
  name: "Typography",
  group: "Foundations",
  description: "Heading and Text — a tight type scale with Inter for UI and JetBrains Mono for code.",
  exports: ["Heading", "Text"],
  examples: [
    {
      title: "Headings",
      code: `<Heading level={1}>The quick brown penguin</Heading>
<Heading level={2}>The quick brown penguin</Heading>
<Heading level={3}>The quick brown penguin</Heading>
<Heading level={4}>The quick brown penguin</Heading>
<Heading level={5}>The quick brown penguin</Heading>
<Heading level={6}>The quick brown penguin</Heading>`,
      align: "start",
      Preview: () => (
        <div className="flex flex-col gap-3">
          {([1, 2, 3, 4, 5, 6] as const).map((l) => (
            <Heading key={l} level={l}>
              The quick brown penguin
            </Heading>
          ))}
        </div>
      ),
    },
    {
      title: "Text",
      code: `<Text>Body copy at 15px with relaxed leading.</Text>
<Text size="sm" muted>Secondary text for descriptions and captions.</Text>
<Text weight="medium">Medium weight for emphasis.</Text>
<Text mono size="sm">~/.config/tuxui/theme.toml</Text>`,
      align: "start",
      Preview: () => (
        <div className="flex flex-col gap-2">
          <Text>Body copy at 15px with relaxed leading.</Text>
          <Text size="sm" muted>
            Secondary text for descriptions and captions.
          </Text>
          <Text weight="medium">Medium weight for emphasis.</Text>
          <Text mono size="sm">
            ~/.config/tuxui/theme.toml
          </Text>
        </div>
      ),
    },
  ],
  props: [
    {
      title: "Heading",
      rows: [
        { name: "level", type: `1–6 | "h1"–"h6"`, default: "2", description: "Semantic level and size." },
        { name: "as", type: `"h1"–"h6" | "p" | "span" | "div"`, description: "Render a different element with the same styles." },
        { name: "muted", type: "boolean", description: "Secondary color." },
      ],
    },
    {
      title: "Text",
      rows: [
        { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl"`, default: `"md"`, description: "Font size." },
        { name: "weight", type: `"normal" | "medium" | "semibold" | "bold"`, default: `"normal"`, description: "Font weight." },
        { name: "muted / mono / truncate", type: "boolean", description: "Secondary color / monospace / single-line ellipsis." },
        { name: "as", type: `"p" | "span" | "div" | "label" | "small" | "code" | …`, default: `"p"`, description: "Rendered element." },
      ],
    },
  ],
};

/* ─── Theme toggle ─────────────────────────────────────────────── */
export const themeToggle: ComponentDoc = {
  slug: "theme-toggle",
  name: "Theme Toggle",
  group: "Foundations",
  description: "Switch between light, dark and system themes. Needs a ThemeProvider above it.",
  exports: ["ThemeToggle", "ThemeProvider", "useTheme"],
  examples: [
    {
      title: "Variants",
      code: `<ThemeToggle />
<ThemeToggle showSystem />`,
      Preview: () => (
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <ThemeToggle showSystem />
        </div>
      ),
    },
    {
      title: "useTheme",
      description: "Build your own control with the hook.",
      lang: "tsx",
      code: `import { useTheme } from "tuxui";

function ThemeLabel() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>{theme} → {resolvedTheme}</button>;
}`,
      Preview: () => <p className="text-sm text-tux-fg-muted">See the Theming guide for details.</p>,
    },
  ],
  props: [
    {
      title: "ThemeToggle",
      rows: [
        { name: "showSystem", type: "boolean", default: "false", description: "Segmented light / dark / system control." },
        { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "Button size." },
      ],
    },
    {
      title: "ThemeProvider",
      rows: [
        { name: "defaultTheme", type: `"light" | "dark" | "system"`, default: `"system"`, description: "Used when nothing is stored." },
        { name: "storageKey", type: "string", default: `"tuxui-theme"`, description: "localStorage key." },
        { name: "attribute", type: `"class" | "data-theme"`, default: `"class"`, description: "Applies .dark or data-theme=\"dark\" to <html>." },
      ],
    },
  ],
};
