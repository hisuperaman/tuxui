import React from "react";
import { Link } from "wouter";
import { Alert } from "tuxui";
import { DocsLayout, PageHeader, SectionHeading } from "@/components/DocsLayout";
import { C, CodeBlock } from "@/components/CodeBlock";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="relative pb-10 pl-10 last:pb-0">
      <span className="absolute left-0 top-0 flex size-6 items-center justify-center rounded-full border border-tux-border bg-tux-bg font-tux-mono text-xs text-tux-fg-muted">
        {n}
      </span>
      <span aria-hidden className="absolute bottom-0 left-3 top-8 w-px bg-tux-border [li:last-child>&]:hidden" />
      <h3 className="mb-2 text-base font-semibold text-tux-fg">{title}</h3>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-tux-fg-muted">{children}</div>
    </li>
  );
}

export function GettingStarted() {
  const toc = [
    { id: "requirements", label: "Requirements" },
    { id: "installation", label: "Installation" },
    { id: "next", label: "Next steps" },
  ];

  return (
    <DocsLayout toc={toc}>
      <PageHeader eyebrow="get started" title="Installation">
        TuxUI is a small set of React components with a quiet, Linux-flavoured look: neutral surfaces, hairline borders,
        crisp type and nothing that shouts. Built on Radix primitives and styled with Tailwind CSS v4.
      </PageHeader>

      <SectionHeading id="requirements">Requirements</SectionHeading>
      <div className="flex flex-wrap gap-2">
        {["react ≥ 18", "tailwindcss ≥ 4", "node ≥ 18"].map((r) => (
          <span key={r} className="rounded-tux-sm border border-tux-border px-2 py-1 font-tux-mono text-xs text-tux-fg-muted">
            {r}
          </span>
        ))}
      </div>

      <SectionHeading id="installation">Installation</SectionHeading>
      <ol className="mt-6">
        <Step n={1} title="Install the package">
          <p>
            Radix primitives, <C>lucide-react</C> and the class utilities ship as dependencies — you only need TuxUI
            itself (plus React and Tailwind, which you likely have).
          </p>
          <CodeBlock lang="bash" code="npm install tuxui" />
        </Step>

        <Step n={2} title="Import the styles">
          <p>
            Add TuxUI after Tailwind in your main stylesheet. It registers the design tokens, the <C>dark:</C> variant and
            tells Tailwind to scan the compiled components — no <C>@source</C> or config needed on your side.
          </p>
          <CodeBlock
            lang="css"
            title="src/index.css"
            code={`@import "tailwindcss";
@import "tuxui/styles";`}
          />
        </Step>

        <Step n={3} title="Add the ThemeProvider">
          <p>
            Wrap your app once. It applies <C>.dark</C> to <C>&lt;html&gt;</C>, follows the OS when set to{" "}
            <C>"system"</C>, and remembers the choice in localStorage.
          </p>
          <CodeBlock
            title="src/main.tsx"
            code={`import { ThemeProvider, Toaster } from "tuxui";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system">
    <App />
    <Toaster />
  </ThemeProvider>
);`}
          />
        </Step>

        <Step n={4} title="Use components">
          <CodeBlock
            code={`import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle, Switch } from "tuxui";

export function Settings() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Power</CardTitle>
      </CardHeader>
      <CardContent>
        <Switch label="Suspend when lid closes" defaultChecked />
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="sm">Apply</Button>
      </CardFooter>
    </Card>
  );
}`}
          />
        </Step>
      </ol>

      <Alert variant="info" title="Avoid a theme flash" className="mt-10">
        Apps that render on the client can set the theme class before React loads. Add the inline script from the{" "}
        <Link href="/docs/theming#flash" className="text-tux-fg underline underline-offset-4">
          theming guide
        </Link>{" "}
        to your <C>index.html</C>.
      </Alert>

      <SectionHeading id="next">Next steps</SectionHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { href: "/docs/theming", title: "Theming", desc: "Tokens, dark mode and brand colors." },
          { href: "/docs/components", title: "Components", desc: "Live examples and props for everything." },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-tux-lg border border-tux-border p-4 transition-colors hover:border-tux-border-strong hover:bg-tux-bg-subtle"
          >
            <p className="text-sm font-medium text-tux-fg">{item.title} →</p>
            <p className="mt-1 text-[13px] text-tux-fg-muted">{item.desc}</p>
          </Link>
        ))}
      </div>
    </DocsLayout>
  );
}
