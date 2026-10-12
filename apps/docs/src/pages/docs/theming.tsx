import { DocsLayout, PageHeader, SectionHeading } from "@/components/DocsLayout";
import { C, CodeBlock } from "@/components/CodeBlock";

const colorTokens: Array<{ token: string; utility: string; use: string }> = [
  { token: "--tux-bg", utility: "bg-tux-bg", use: "Page background" },
  { token: "--tux-bg-subtle", utility: "bg-tux-bg-subtle", use: "Sidebars, code, footers" },
  { token: "--tux-surface", utility: "bg-tux-surface", use: "Cards" },
  { token: "--tux-overlay", utility: "bg-tux-overlay", use: "Menus, popovers, dialogs" },
  { token: "--tux-muted", utility: "bg-tux-muted", use: "Hover fills, tracks" },
  { token: "--tux-fg", utility: "text-tux-fg", use: "Primary text" },
  { token: "--tux-fg-muted", utility: "text-tux-fg-muted", use: "Secondary text" },
  { token: "--tux-fg-subtle", utility: "text-tux-fg-subtle", use: "Placeholders, hints" },
  { token: "--tux-border", utility: "border-tux-border", use: "Default hairline" },
  { token: "--tux-border-strong", utility: "border-tux-border-strong", use: "Hover / control borders" },
  { token: "--tux-primary", utility: "bg-tux-primary", use: "Primary actions (ink)" },
  { token: "--tux-brand", utility: "bg-tux-brand", use: "Accent — used sparingly" },
  { token: "--tux-success", utility: "text-tux-success", use: "Positive status" },
  { token: "--tux-warning", utility: "text-tux-warning", use: "Caution" },
  { token: "--tux-danger", utility: "text-tux-danger", use: "Errors, destructive" },
  { token: "--tux-info", utility: "text-tux-info", use: "Informational" },
];

function Swatch({ token }: { token: string }) {
  return (
    <span
      className="inline-block size-5 shrink-0 rounded-tux-sm border border-tux-border"
      style={{ background: `var(${token})` }}
    />
  );
}

export function Theming() {
  const toc = [
    { id: "tokens", label: "Color tokens" },
    { id: "shape", label: "Radius, shadow, type" },
    { id: "dark-mode", label: "Dark mode" },
    { id: "flash", label: "Avoiding a flash" },
    { id: "customize", label: "Customizing" },
  ];

  return (
    <DocsLayout toc={toc}>
      <PageHeader eyebrow="get started" title="Theming">
        Everything is driven by CSS custom properties. TuxUI maps them into Tailwind's theme, so the same tokens work as
        utilities in your own markup — <C>bg-tux-surface</C>, <C>text-tux-fg-muted</C>, <C>rounded-tux</C>.
      </PageHeader>

      <SectionHeading id="tokens">Color tokens</SectionHeading>
      <p className="mb-4 text-sm leading-relaxed text-tux-fg-muted">
        Neutral by design. The primary color is ink — near-black in light mode, near-white in dark — so the interface
        stays calm and your content carries the color. Toggle the theme to compare.
      </p>
      <div className="overflow-x-auto rounded-tux-lg border border-tux-border">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-tux-bg-subtle text-xs text-tux-fg-muted">
            <tr className="border-b border-tux-border">
              <th className="px-4 py-2.5 font-medium">Token</th>
              <th className="px-4 py-2.5 font-medium">Utility</th>
              <th className="px-4 py-2.5 font-medium">Used for</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tux-border">
            {colorTokens.map((t) => (
              <tr key={t.token}>
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-3 font-tux-mono text-[13px] text-tux-fg">
                    <Swatch token={t.token} />
                    {t.token}
                  </span>
                </td>
                <td className="px-4 py-2.5 font-tux-mono text-[12px] text-tux-fg-muted">{t.utility}</td>
                <td className="px-4 py-2.5 text-tux-fg-muted">{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionHeading id="shape">Radius, shadow, type</SectionHeading>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { title: "Radius", lines: ["--tux-radius-sm  4px", "--tux-radius     6px", "--tux-radius-lg  8px", "--tux-radius-xl 12px"] },
          { title: "Shadow", lines: ["--tux-shadow-sm", "--tux-shadow", "--tux-shadow-lg", "floating layers only"] },
          { title: "Type", lines: ["--tux-font-sans  Inter", "--tux-font-mono  JetBrains", "fallbacks: system-ui,", "Cantarell, Ubuntu"] },
        ].map((b) => (
          <div key={b.title} className="rounded-tux-lg border border-tux-border p-4">
            <p className="mb-2 text-sm font-medium">{b.title}</p>
            <pre className="font-tux-mono text-[12px] leading-relaxed text-tux-fg-muted">{b.lines.join("\n")}</pre>
          </div>
        ))}
      </div>

      <SectionHeading id="dark-mode">Dark mode</SectionHeading>
      <p className="mb-4 text-sm leading-relaxed text-tux-fg-muted">
        Dark values apply under <C>.dark</C> or <C>[data-theme="dark"]</C> on any ancestor. <C>ThemeProvider</C> sets
        this on <C>&lt;html&gt;</C>; Tailwind's <C>dark:</C> variant is wired to the same selector.
      </p>
      <CodeBlock
        code={`import { useTheme } from "tuxui";

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

setTheme("dark");     // "light" | "dark" | "system"
resolvedTheme;        // what's actually applied: "light" | "dark"`}
      />

      <SectionHeading id="flash">Avoiding a flash</SectionHeading>
      <p className="mb-4 text-sm leading-relaxed text-tux-fg-muted">
        In client-rendered apps, React mounts after first paint. Put this in <C>&lt;head&gt;</C> to apply the stored theme
        immediately:
      </p>
      <CodeBlock
        title="index.html"
        code={`<script>
  try {
    const t = localStorage.getItem("tuxui-theme") || "system";
    const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.add(dark ? "dark" : "light");
  } catch (e) {}
</script>`}
      />

      <SectionHeading id="customize">Customizing</SectionHeading>
      <p className="mb-4 text-sm leading-relaxed text-tux-fg-muted">
        Override any token after the import. For example, a blue primary and rounder corners:
      </p>
      <CodeBlock
        lang="css"
        title="src/index.css"
        code={`@import "tailwindcss";
@import "tuxui/styles";

:root {
  --tux-primary: #2563eb;
  --tux-primary-hover: #1d4ed8;
  --tux-primary-fg: #ffffff;
  --tux-radius: 8px;
  --tux-radius-lg: 12px;
}

.dark {
  --tux-primary: #60a5fa;
  --tux-primary-hover: #93c5fd;
  --tux-primary-fg: #09090b;
}`}
      />
      <p className="mt-4 text-sm leading-relaxed text-tux-fg-muted">
        Every component also accepts <C>className</C>, merged with <C>tailwind-merge</C> so your classes win over the
        defaults.
      </p>
    </DocsLayout>
  );
}

