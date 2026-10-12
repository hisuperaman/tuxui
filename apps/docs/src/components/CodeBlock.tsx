import React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "tuxui";
import { highlight, type Language } from "@/lib/highlight";

export function useCopy(timeout = 1600) {
  const [copied, setCopied] = React.useState(false);
  const copy = React.useCallback(
    (text: string) => {
      navigator.clipboard?.writeText(text).then(
        () => {
          setCopied(true);
          setTimeout(() => setCopied(false), timeout);
        },
        () => {}
      );
    },
    [timeout]
  );
  return { copied, copy };
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-tux text-tux-fg-subtle",
        "transition-colors hover:bg-tux-muted hover:text-tux-fg",
        "outline-none focus-visible:ring-2 focus-visible:ring-tux-ring/70",
        className
      )}
    >
      {copied ? <Check size={14} className="text-tux-success" /> : <Copy size={14} />}
    </button>
  );
}

export interface CodeBlockProps {
  code: string;
  lang?: Language;
  /** Shown in the header bar, e.g. "src/index.css". Defaults to the language. */
  title?: string;
  className?: string;
  /** Drop outer border/radius — for embedding inside another frame. */
  bare?: boolean;
}

export function CodeBlock({ code, lang = "tsx", title, className, bare = false }: CodeBlockProps) {
  const trimmed = code.trim();
  return (
    <div
      className={cn(
        "group relative overflow-hidden bg-tux-bg-subtle",
        !bare && "rounded-tux-lg border border-tux-border",
        className
      )}
    >
      <div className="flex h-10 items-center justify-between border-b border-tux-border pl-4 pr-1.5">
        <span className="font-tux-mono text-xs text-tux-fg-subtle">{title ?? lang}</span>
        <CopyButton text={trimmed} />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-tux-mono text-[13px] leading-[1.7] text-tux-fg">
        <code>
          {lang === "bash"
            ? trimmed.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && "\n"}
                  {line && !line.startsWith("#") && <span className="select-none text-tux-fg-subtle">$ </span>}
                  {highlight(line, "bash")}
                </React.Fragment>
              ))
            : highlight(trimmed, lang)}
        </code>
      </pre>
    </div>
  );
}

/** Inline `code` for prose. */
export function C({ children }: { children: React.ReactNode }) {
  return <code className="prose-code">{children}</code>;
}
