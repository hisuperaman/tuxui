import { Link, useLocation } from "wouter";
import { Badge, ThemeToggle, cn } from "tuxui";
import { Github, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { REPO_URL, VERSION } from "@/lib/site";

const links = [
  { href: "/docs/getting-started", label: "Docs", match: (l: string) => l.startsWith("/docs") && !l.startsWith("/docs/components") },
  { href: "/docs/components", label: "Components", match: (l: string) => l.startsWith("/docs/components") },
];

export function TopNav({ menuOpen, onMenuToggle }: { menuOpen?: boolean; onMenuToggle?: () => void }) {
  const [location] = useLocation();
  const inDocs = location.startsWith("/docs");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-tux-border bg-tux-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-6 px-4 md:px-6">
        {inDocs && (
          <button
            type="button"
            onClick={onMenuToggle}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="-ml-1.5 inline-flex size-9 items-center justify-center rounded-tux text-tux-fg-muted hover:bg-tux-muted hover:text-tux-fg md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        )}

        <Link href="/" className="flex items-center gap-2.5 rounded-tux outline-none focus-visible:ring-2 focus-visible:ring-tux-ring/70">
          <Logo />
          <Badge variant="outline" size="sm" className="hidden font-tux-mono font-normal text-tux-fg-muted sm:inline-flex">
            v{VERSION}
          </Badge>
        </Link>

        <nav className="hidden items-center gap-1 text-sm md:flex">
          {links.map(({ href, label, match }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-tux px-3 py-1.5 transition-colors",
                match(location) ? "text-tux-fg" : "text-tux-fg-muted hover:text-tux-fg"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="inline-flex size-9 items-center justify-center rounded-tux text-tux-fg-muted transition-colors hover:bg-tux-muted hover:text-tux-fg"
          >
            <Github size={18} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
