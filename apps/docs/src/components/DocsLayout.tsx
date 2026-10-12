import React from "react";
import { Link, useLocation } from "wouter";
import { cn } from "tuxui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { componentsByGroup, docPages } from "@/content";

/* ─── Mobile nav state (shared with TopNav via App) ─────────── */
export const NavContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({
  open: false,
  setOpen: () => {},
});

function SideLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [location] = useLocation();
  const active = location === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-8 items-center rounded-tux px-3 text-sm transition-colors",
        active
          ? "bg-tux-muted font-medium text-tux-fg"
          : "text-tux-fg-muted hover:bg-tux-muted/60 hover:text-tux-fg"
      )}
    >
      {children}
    </Link>
  );
}

function SideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 px-3 font-tux-mono text-[11px] uppercase tracking-wider text-tux-fg-subtle">{title}</p>
      <div className="flex flex-col gap-px">{children}</div>
    </div>
  );
}

function SidebarNav() {
  return (
    <nav className="flex flex-col gap-6" aria-label="Documentation">
      <SideSection title="Get started">
        <SideLink href="/docs/getting-started">Installation</SideLink>
        <SideLink href="/docs/theming">Theming</SideLink>
        <SideLink href="/docs/components">All components</SideLink>
      </SideSection>
      {componentsByGroup.map(({ group, items }) => (
        <SideSection key={group} title={group}>
          {items.map((c) => (
            <SideLink key={c.slug} href={`/docs/components/${c.slug}`}>
              {c.name}
            </SideLink>
          ))}
        </SideSection>
      ))}
    </nav>
  );
}

function Pager() {
  const [location] = useLocation();
  const i = docPages.findIndex((p) => p.href === location);
  if (i === -1) return null;
  const prev = docPages[i - 1];
  const next = docPages[i + 1];
  const card = "group flex flex-col gap-1 rounded-tux-lg border border-tux-border px-4 py-3 transition-colors hover:border-tux-border-strong hover:bg-tux-bg-subtle";
  return (
    <div className="mt-16 grid grid-cols-2 gap-3 border-t border-tux-border pt-8">
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="flex items-center gap-1 text-xs text-tux-fg-subtle">
            <ArrowLeft size={12} /> Previous
          </span>
          <span className="text-sm font-medium">{prev.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className={cn(card, "items-end text-right")}>
          <span className="flex items-center gap-1 text-xs text-tux-fg-subtle">
            Next <ArrowRight size={12} />
          </span>
          <span className="text-sm font-medium">{next.label}</span>
        </Link>
      )}
    </div>
  );
}

export interface TocItem {
  id: string;
  label: string;
}

function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = React.useState(items[0]?.id);

  React.useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="flex flex-col gap-1 text-[13px]">
      <p className="mb-2 font-tux-mono text-[11px] uppercase tracking-wider text-tux-fg-subtle">On this page</p>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            "border-l py-1 pl-3 transition-colors",
            active === item.id
              ? "border-tux-fg text-tux-fg"
              : "border-tux-border text-tux-fg-muted hover:text-tux-fg"
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function DocsLayout({ children, toc }: { children: React.ReactNode; toc?: TocItem[] }) {
  const { open, setOpen } = React.useContext(NavContext);

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl">
      {/* Desktop sidebar */}
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-tux-border px-3 py-8 md:block">
        <SidebarNav />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 top-14 z-30 md:hidden">
          <div className="absolute inset-0 bg-black/30 animate-tux-fade-in" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto border-r border-tux-border bg-tux-bg px-3 py-6 animate-tux-fade-in">
            <SidebarNav />
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-3xl">
          {children}
          <Pager />
        </div>
      </main>

      {toc && toc.length > 0 && (
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 py-12 pr-6 xl:block">
          <Toc items={toc} />
        </aside>
      )}
    </div>
  );
}

/* ─── Page header used by every docs page ───────────────────── */
export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-10 flex flex-col gap-3">
      {eyebrow && <p className="font-tux-mono text-xs text-tux-fg-subtle">{eyebrow}</p>}
      <h1 className="text-3xl font-semibold tracking-[-0.03em] text-tux-fg sm:text-4xl">{title}</h1>
      {children && <div className="text-[15px] leading-relaxed text-tux-fg-muted">{children}</div>}
    </header>
  );
}

export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="group mb-3 mt-12 scroll-mt-20 text-xl font-semibold tracking-[-0.02em] text-tux-fg first:mt-0">
      <a href={`#${id}`} className="outline-none">
        {children}
        <span className="ml-2 font-tux-mono text-tux-fg-subtle opacity-0 transition-opacity group-hover:opacity-100">#</span>
      </a>
    </h2>
  );
}
