import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger, cn } from "tuxui";
import type { Example as ExampleDef, PropsTableDef } from "@/content/types";
import { CodeBlock, CopyButton } from "./CodeBlock";

/** Renders `backtick` spans in short strings as inline code. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className="prose-code">
            {part.slice(1, -1)}
          </code>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function ExampleFrame({ example, id }: { example: ExampleDef; id: string }) {
  const { title, description, code, lang = "tsx", Preview, align = "center" } = example;
  return (
    <section className="mt-10 first:mt-0">
      <h3 id={id} className="mb-1.5 scroll-mt-20 text-base font-semibold tracking-[-0.01em] text-tux-fg">
        {title}
      </h3>
      {description && (
        <p className="mb-3 text-sm leading-relaxed text-tux-fg-muted">
          <RichText text={description} />
        </p>
      )}

      <Tabs defaultValue="preview" className="mt-3">
        <div className="flex items-center justify-between">
          <TabsList variant="pill">
            <TabsTrigger value="preview" className="h-7 px-2.5 text-[13px]">
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="h-7 px-2.5 text-[13px]">
              Code
            </TabsTrigger>
          </TabsList>
          <CopyButton text={code.trim()} />
        </div>
        <TabsContent value="preview" className="mt-2">
          <div
            className={cn(
              "flex min-h-48 w-full overflow-x-auto rounded-tux-lg border border-tux-border p-6 sm:p-10",
              "bg-[radial-gradient(var(--tux-border)_1px,transparent_1px)] [background-size:16px_16px]",
              align === "center" ? "items-center justify-center" : "items-start justify-start"
            )}
          >
            <Preview />
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-2">
          <CodeBlock code={code} lang={lang} />
        </TabsContent>
      </Tabs>
    </section>
  );
}

export function PropsTable({ def }: { def: PropsTableDef }) {
  return (
    <div className="mt-6 first:mt-0">
      {def.title && <h3 className="mb-2 font-tux-mono text-sm font-medium text-tux-fg">{def.title}</h3>}
      <div className="overflow-x-auto rounded-tux-lg border border-tux-border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-tux-bg-subtle text-xs text-tux-fg-muted">
            <tr className="border-b border-tux-border">
              <th className="w-[22%] px-4 py-2.5 font-medium">Prop</th>
              <th className="w-[38%] px-4 py-2.5 font-medium">Type</th>
              <th className="px-4 py-2.5 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tux-border">
            {def.rows.map((row) => (
              <tr key={row.name} className="align-top">
                <td className="px-4 py-3 font-tux-mono text-[13px] text-tux-fg">{row.name}</td>
                <td className="px-4 py-3">
                  <code className="font-tux-mono text-[12px] leading-relaxed text-tux-fg-muted">{row.type}</code>
                  {row.default && (
                    <div className="mt-1 font-tux-mono text-[11px] text-tux-fg-subtle">default: {row.default}</div>
                  )}
                </td>
                <td className="px-4 py-3 leading-relaxed text-tux-fg-muted">{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
