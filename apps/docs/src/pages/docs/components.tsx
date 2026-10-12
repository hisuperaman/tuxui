import { Link } from "wouter";
import { Badge } from "tuxui";
import { ArrowUpRight } from "lucide-react";
import { DocsLayout, PageHeader, SectionHeading } from "@/components/DocsLayout";
import { CodeBlock, C } from "@/components/CodeBlock";
import { ExampleFrame, PropsTable, RichText } from "@/components/Example";
import { components, componentsByGroup, findComponent } from "@/content";
import NotFound from "../not-found";

/* ─── /docs/components ─────────────────────────────────────────── */
export function ComponentsIndex() {
  return (
    <DocsLayout>
      <PageHeader eyebrow="components" title="Components">
        {components.length} accessible building blocks. Each one is a small React wrapper around a Radix primitive or plain
        HTML, styled with the TuxUI tokens.
      </PageHeader>

      {componentsByGroup.map(({ group, items }) => (
        <section key={group} className="mb-10">
          <h2 className="mb-3 font-tux-mono text-xs uppercase tracking-wider text-tux-fg-subtle">{group}</h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-tux-lg border border-tux-border bg-tux-border sm:grid-cols-2">
            {items.map((c) => (
              <Link
                key={c.slug}
                href={`/docs/components/${c.slug}`}
                className="group flex flex-col gap-1 bg-tux-bg p-4 transition-colors hover:bg-tux-bg-subtle"
              >
                <span className="flex items-center justify-between text-sm font-medium text-tux-fg">
                  {c.name}
                  <ArrowUpRight size={14} className="text-tux-fg-subtle opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="text-[13px] leading-snug text-tux-fg-muted">{c.description}</span>
              </Link>
            ))}
            {items.length % 2 === 1 && <div className="hidden bg-tux-bg sm:block" />}
          </div>
        </section>
      ))}
    </DocsLayout>
  );
}

/* ─── /docs/components/:slug ───────────────────────────────────── */
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function importLine(names: string[]) {
  const oneLine = `import { ${names.join(", ")} } from "tuxui";`;
  return oneLine.length <= 72 ? oneLine : `import {\n  ${names.join(",\n  ")},\n} from "tuxui";`;
}

function radixUrl(part: string) {
  const kebab = part.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  const section = part === "Slot" ? "utilities" : "components";
  return `https://www.radix-ui.com/primitives/docs/${section}/${kebab}`;
}

export function ComponentPage({ params }: { params: { slug: string } }) {
  const doc = findComponent(params.slug);
  if (!doc) return <NotFound />;

  const exampleIds = doc.examples.map((e) => `example-${slugify(e.title)}`);
  const toc = [
    { id: "usage", label: "Usage" },
    ...doc.examples.map((e, i) => ({ id: exampleIds[i], label: e.title })),
    ...(doc.props ? [{ id: "api", label: "API reference" }] : []),
  ];

  return (
    <DocsLayout toc={toc}>
      <PageHeader eyebrow={`components / ${doc.group.toLowerCase()}`} title={doc.name}>
        <p>{doc.description}</p>
        {doc.radix && (
          <div className="mt-4">
            <Badge variant="outline" size="sm" className="font-tux-mono font-normal text-tux-fg-muted">
              built on Radix {doc.radix}
            </Badge>
          </div>
        )}
      </PageHeader>

      <SectionHeading id="usage">Usage</SectionHeading>
      <CodeBlock
        code={importLine(doc.exports)}
        lang="tsx"
      />

      <SectionHeading id="examples">Examples</SectionHeading>
      {doc.examples.map((example, i) => (
        <ExampleFrame key={example.title} example={example} id={exampleIds[i]} />
      ))}

      {doc.props && (
        <>
          <SectionHeading id="api">API reference</SectionHeading>
          {doc.props.map((def, i) => (
            <PropsTable key={def.title ?? i} def={def} />
          ))}
        </>
      )}

      {doc.notes && (
        <ul className="mt-6 flex flex-col gap-2 text-sm leading-relaxed text-tux-fg-muted">
          {doc.notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="select-none font-tux-mono text-tux-fg-subtle">—</span>
              <span>
                <RichText text={note} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {doc.radix && (
        <p className="mt-6 text-sm text-tux-fg-muted">
          All other props are forwarded to the underlying Radix part — see the{" "}
          <a
            className="text-tux-fg underline underline-offset-4"
            href={radixUrl(doc.radix)}
            target="_blank"
            rel="noreferrer"
          >
            Radix {doc.radix} docs
          </a>
          . Styles can be extended with <C>className</C> on every part.
        </p>
      )}
    </DocsLayout>
  );
}
