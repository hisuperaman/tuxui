import { cn } from "tuxui";

/** Prompt-style mark: `>_` with an amber cursor. */
export function LogoMark({ className, blink = false }: { className?: string; blink?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden className={cn("size-6", className)}>
      <rect width="64" height="64" rx="14" className="fill-tux-primary" />
      <path
        d="M18 22L28 32L18 42"
        className="stroke-tux-primary-fg"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="32" y="39" width="15" height="5" rx="2.5" className={cn("fill-tux-brand", blink && "cursor-blink")} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-tux-mono text-[15px] font-semibold tracking-tight text-tux-fg">tuxui</span>
    </span>
  );
}
