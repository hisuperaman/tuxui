import React from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

/* ─── Primitives ───────────────────────────────────────────────── */
export const BreadcrumbList = React.forwardRef<HTMLOListElement, React.OlHTMLAttributes<HTMLOListElement>>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      className={cn("flex flex-wrap items-center gap-1.5 break-words text-sm text-tux-fg-muted", className)}
      {...props}
    />
  )
);
BreadcrumbList.displayName = "BreadcrumbList";

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn("inline-flex items-center gap-1.5", className)} {...props} />
  )
);
BreadcrumbItem.displayName = "BreadcrumbItem";

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, ...props }, ref) => (
    <a
      ref={ref}
      className={cn("rounded-tux-sm transition-colors duration-100 hover:text-tux-fg", focusRing, className)}
      {...props}
    />
  )
);
BreadcrumbLink.displayName = "BreadcrumbLink";

export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span ref={ref} aria-current="page" className={cn("font-medium text-tux-fg", className)} {...props} />
  )
);
BreadcrumbPage.displayName = "BreadcrumbPage";

/** Defaults to a path-style `/`. Pass children to use a different glyph. */
export const BreadcrumbSeparator = ({ children, className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn("select-none text-tux-fg-subtle [&_svg]:size-3.5", className)}
    {...props}
  >
    {children ?? "/"}
  </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

export const BreadcrumbEllipsis = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span role="presentation" className={cn("flex size-5 items-center justify-center", className)} {...props}>
    <MoreHorizontal size={16} aria-hidden />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

/* ─── Root (+ data-driven shortcut) ───────────────────────────── */
export interface BreadcrumbEntry {
  label: React.ReactNode;
  /** Omit on the last item — it renders as the current page. */
  href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Shortcut: render the trail from data. Omit to compose with primitives. */
  items?: BreadcrumbEntry[];
  separator?: React.ReactNode;
}

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, separator, className, children, ...props }, ref) => (
    <nav ref={ref} aria-label="Breadcrumb" className={className} {...props}>
      {items ? (
        <BreadcrumbList>
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <React.Fragment key={i}>
                <BreadcrumbItem>
                  {last || !item.href ? (
                    <BreadcrumbPage aria-current={last ? "page" : undefined}>{item.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!last && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      ) : (
        children
      )}
    </nav>
  )
);
Breadcrumb.displayName = "Breadcrumb";

export const BreadcrumbRoot = Breadcrumb;
