/**
 * TuxUI Toast — a tiny imperative toast store.
 *
 * Plain pub/sub, so it works anywhere without React context.
 * Mount <Toaster /> once to render active toasts.
 *
 * @example
 * toast("Message");
 * toast.success("Saved", { description: "Changes applied." });
 * toast.error("Failed");
 */

export type ToastVariant = "default" | "success" | "warning" | "destructive" | "info";

export interface ToastData {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  /** Milliseconds before auto-dismiss. 0 keeps it open. @default 4000 */
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  /** Set while the exit animation runs. */
  leaving?: boolean;
}

export type ToastOptions = Partial<Omit<ToastData, "id" | "title" | "leaving">>;
export type ToastListener = (toasts: ToastData[]) => void;

const EXIT_MS = 160;

let toasts: ToastData[] = [];
const listeners = new Set<ToastListener>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let counter = 0;

function emit() {
  const snapshot = [...toasts];
  listeners.forEach((l) => l(snapshot));
}

function add(data: Omit<ToastData, "id">): string {
  const id = `toast-${++counter}`;
  const duration = data.duration ?? 4000;
  toasts = [...toasts, { ...data, id, duration }];
  emit();
  if (duration > 0) timers.set(id, setTimeout(() => dismiss(id), duration));
  return id;
}

function dismiss(id?: string) {
  const targets = id ? toasts.filter((t) => t.id === id) : toasts;
  if (targets.length === 0) return;

  targets.forEach((t) => {
    clearTimeout(timers.get(t.id));
    timers.delete(t.id);
  });
  const ids = new Set(targets.map((t) => t.id));
  toasts = toasts.map((t) => (ids.has(t.id) ? { ...t, leaving: true } : t));
  emit();

  setTimeout(() => {
    toasts = toasts.filter((t) => !ids.has(t.id));
    emit();
  }, EXIT_MS);
}

function subscribe(listener: ToastListener): () => void {
  listeners.add(listener);
  listener([...toasts]);
  return () => {
    listeners.delete(listener);
  };
}

// ─── Public API ───────────────────────────────────────────────────────────────

function toastFn(title: string, opts?: ToastOptions): string {
  return add({ ...opts, title });
}

type VariantOptions = Omit<ToastOptions, "variant">;

toastFn.show = (data: Omit<ToastData, "id" | "leaving">) => add(data);
toastFn.success = (title: string, opts?: VariantOptions) => add({ ...opts, title, variant: "success" });
toastFn.error = (title: string, opts?: VariantOptions) => add({ ...opts, title, variant: "destructive" });
toastFn.warning = (title: string, opts?: VariantOptions) => add({ ...opts, title, variant: "warning" });
toastFn.info = (title: string, opts?: VariantOptions) => add({ ...opts, title, variant: "info" });
/** Dismiss one toast by id, or all toasts when called without arguments. */
toastFn.dismiss = dismiss;
toastFn.subscribe = subscribe;

export const toast = toastFn;
