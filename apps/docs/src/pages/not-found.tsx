import { Link } from "wouter";
import { Button } from "tuxui";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-col items-center justify-center px-4 text-center">
      <div className="w-full max-w-md rounded-tux-lg border border-tux-border bg-tux-bg-subtle p-5 text-left font-tux-mono text-[13px]">
        <p className="text-tux-fg-muted">
          <span className="text-tux-fg-subtle">$ </span>cd {typeof window !== "undefined" ? window.location.pathname : "/"}
        </p>
        <p className="mt-1 text-tux-danger">bash: cd: No such file or directory</p>
      </div>
      <h1 className="mt-8 text-2xl font-semibold tracking-[-0.02em]">Page not found</h1>
      <p className="mt-2 text-sm text-tux-fg-muted">It may have moved, or never existed.</p>
      <Button asChild className="mt-6" variant="outline">
        <Link href="/">cd ~</Link>
      </Button>
    </div>
  );
}
