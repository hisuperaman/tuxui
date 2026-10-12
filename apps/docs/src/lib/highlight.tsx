import React from "react";

/**
 * A deliberately small highlighter for the snippets in these docs
 * (tsx, css, bash). Not a parser — just enough to make code scannable.
 */

export type Language = "tsx" | "css" | "bash";

const KEYWORDS =
  "import|from|export|default|function|return|const|let|var|if|else|true|false|null|undefined|new|type|interface|extends|as|async|await";

const patterns: Record<Language, RegExp> = {
  tsx: new RegExp(
    [
      String.raw`(?<com>\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\})`,
      String.raw`(?<str>"[^"\n]*"|'[^'\n]*'|\`[^\`]*\`)`,
      String.raw`(?<tag>(?<=<\/?)[A-Za-z][\w.]*)`,
      String.raw`(?<attr>\b[a-zA-Z][\w-]*(?==[{"']))`,
      String.raw`(?<kw>\b(?:${KEYWORDS})\b)`,
      String.raw`(?<num>\b\d+(?:\.\d+)?\b)`,
    ].join("|"),
    "g"
  ),
  css: new RegExp(
    [
      String.raw`(?<com>\/\*[\s\S]*?\*\/)`,
      String.raw`(?<str>"[^"\n]*"|'[^'\n]*')`,
      String.raw`(?<kw>@[\w-]+)`,
      String.raw`(?<attr>--[\w-]+|\b[a-z-]+(?=\s*:))`,
      String.raw`(?<num>#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms)?\b)`,
    ].join("|"),
    "g"
  ),
  bash: new RegExp(
    [
      String.raw`(?<com>#[^\n]*)`,
      String.raw`(?<str>"[^"\n]*"|'[^'\n]*')`,
      String.raw`(?<kw>^(?:npm|pnpm|yarn|bun|npx)\b)`,
      String.raw`(?<attr>(?<=\s)--?[\w-]+)`,
    ].join("|"),
    "gm"
  ),
};

export function highlight(code: string, lang: Language): React.ReactNode[] {
  const re = patterns[lang];
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(re)) {
    const start = m.index ?? 0;
    if (start > last) out.push(code.slice(last, start));
    const kind = Object.entries(m.groups ?? {}).find(([, v]) => v !== undefined)?.[0];
    out.push(
      <span key={i++} className={kind ? `tok-${kind}` : undefined}>
        {m[0]}
      </span>
    );
    last = start + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
