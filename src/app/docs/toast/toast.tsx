"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

// Toasts with the Sonner / shadcn API and no dependencies:
//   1. Render <Toaster /> once, near the root of your app.
//   2. Call toast("Saved"), toast.success(...), toast.error(...), toast.promise(...)
//      from anywhere, including event handlers outside React components.

export type ToastType = "default" | "success" | "info" | "warning" | "error" | "loading";
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastOptions = {
  id?: string | number;
  description?: React.ReactNode;
  /** Milliseconds before closing. `Infinity` keeps it open. Default 4000. */
  duration?: number;
  /** Overrides the Toaster position for this toast. */
  position?: ToastPosition;
  action?: { label: string; onClick: () => void };
  /** A quiet second button, e.g. "Dismiss". Clicking it closes the toast. */
  cancel?: { label: string; onClick?: () => void };
  /** Replaces the type icon. Pass `null` to hide it. */
  icon?: React.ReactNode;
  /** Show the close button. Default true. */
  dismissible?: boolean;
  onDismiss?: () => void;
};

type ToastData = ToastOptions & {
  id: string | number;
  type: ToastType;
  title: React.ReactNode;
  createdAt: number;
  /** Set by toast.custom(): renders your own content inside the toast frame. */
  render?: (id: string | number) => React.ReactNode;
};

// ---- store -------------------------------------------------------------

let toasts: ToastData[] = [];
const listeners = new Set<() => void>();
let counter = 0;

const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const getSnapshot = () => toasts;
const emptyToasts: ToastData[] = [];
const getServerSnapshot = () => emptyToasts;

function upsert(type: ToastType, title: React.ReactNode, options: ToastOptions = {}) {
  const id = options.id ?? ++counter;
  const existing = toasts.find((t) => t.id === id);
  const next: ToastData = { ...existing, ...options, id, type, title, createdAt: Date.now() };
  toasts = existing ? toasts.map((t) => (t.id === id ? next : t)) : [...toasts, next];
  emit();
  return id;
}

function dismiss(id?: string | number) {
  const removed = id === undefined ? toasts : toasts.filter((t) => t.id === id);
  toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
  removed.forEach((t) => t.onDismiss?.());
  emit();
}

type PromiseMessages<T> = {
  loading: React.ReactNode;
  success: React.ReactNode | ((data: T) => React.ReactNode);
  error: React.ReactNode | ((error: unknown) => React.ReactNode);
};

export const toast = Object.assign(
  (title: React.ReactNode, options?: ToastOptions) => upsert("default", title, options),
  {
    success: (title: React.ReactNode, options?: ToastOptions) => upsert("success", title, options),
    info: (title: React.ReactNode, options?: ToastOptions) => upsert("info", title, options),
    warning: (title: React.ReactNode, options?: ToastOptions) => upsert("warning", title, options),
    error: (title: React.ReactNode, options?: ToastOptions) => upsert("error", title, options),
    loading: (title: React.ReactNode, options?: ToastOptions) =>
      upsert("loading", title, { duration: Infinity, ...options }),
    /** Shows a loading toast, then turns it into success or error when the promise settles. */
    promise<T>(
      promise: Promise<T> | (() => Promise<T>),
      messages: PromiseMessages<T>,
      options?: ToastOptions
    ) {
      const id = upsert("loading", messages.loading, { ...options, duration: Infinity });
      const run = typeof promise === "function" ? promise() : promise;
      run.then(
        (data) => {
          const title =
            typeof messages.success === "function" ? messages.success(data) : messages.success;
          upsert("success", title, { ...options, id, duration: options?.duration ?? 4000 });
        },
        (error) => {
          const title =
            typeof messages.error === "function" ? messages.error(error) : messages.error;
          upsert("error", title, { ...options, id, duration: options?.duration ?? 4000 });
        }
      );
      return run;
    },
    /** Render your own content, e.g. a message with an avatar. Receives the toast id. */
    custom: (render: (id: string | number) => React.ReactNode, options?: ToastOptions) =>
      upsert("default", null, { ...options, render } as ToastOptions),
    dismiss,
  }
);

// ---- icons -------------------------------------------------------------

const svg = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const icons: Record<ToastType, React.ReactNode> = {
  default: null,
  success: (
    <svg {...svg}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  info: (
    <svg {...svg}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
  warning: (
    <svg {...svg}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  ),
  error: (
    <svg {...svg}>
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6M9 9l6 6" />
    </svg>
  ),
  loading: (
    <svg {...svg} className="animate-spin motion-reduce:animate-none">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  ),
};

// Soft colored square behind the icon, like the Tailgrids toast.
const iconBox: Record<ToastType, string> = {
  default: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  info: "bg-info/10 text-info",
  warning: "bg-warning/10 text-warning",
  error: "bg-destructive/10 text-destructive",
  loading: "bg-muted text-muted-foreground",
};

// Where a toast comes from and goes to, per position.
const hiddenFrom: Record<ToastPosition, string> = {
  "top-left": "-translate-x-6",
  "bottom-left": "-translate-x-6",
  "top-right": "translate-x-6",
  "bottom-right": "translate-x-6",
  "top-center": "-translate-y-4",
  "bottom-center": "translate-y-4",
};

// ---- one toast ---------------------------------------------------------

function ToastItem({ data, position }: { data: ToastData; position: ToastPosition }) {
  const [shown, setShown] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const paused = hovered || focused;
  const remaining = React.useRef(data.duration ?? 4000);
  const closingRef = React.useRef(false);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = React.useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setLeaving(true);
    // Matches the exit transition below.
    closeTimerRef.current = setTimeout(() => dismiss(data.id), 200);
  }, [data.id]);

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const ref = React.useRef<HTMLLIElement>(null);

  // Start hidden, make the browser apply that hidden style (reading layout
  // forces it), then switch to shown, so the enter transition always runs.
  React.useLayoutEffect(() => {
    void ref.current?.getBoundingClientRect();
    setShown(true);
  }, []);

  // Restart the timer when the toast is updated (e.g. loading -> success).
  React.useEffect(() => {
    remaining.current = data.duration ?? 4000;
  }, [data.createdAt, data.duration]);

  // Auto-close, paused while hovered or focused.
  React.useEffect(() => {
    if (paused || leaving || !Number.isFinite(remaining.current)) return;
    const startedAt = Date.now();
    const timer = setTimeout(close, Math.max(0, remaining.current));
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt;
    };
  }, [paused, leaving, close, data.createdAt, data.duration]);

  const visible = shown && !leaving;
  const icon = data.icon !== undefined ? data.icon : icons[data.type];

  return (
    // The outer grid row grows from 0 to its height (and back on close), so
    // the other toasts glide into place instead of jumping.
    <li
      ref={ref}
      role={data.type === "error" ? "alert" : "status"}
      aria-atomic="true"
      data-slot="toast"
      data-type={data.type}
      data-state={visible ? "open" : "closed"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setFocused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && data.dismissible !== false) {
          e.stopPropagation();
          close();
        }
      }}
      className={cn(
        "pointer-events-auto grid w-full",
        "transition-[grid-template-rows,opacity,translate,scale] motion-reduce:transition-[opacity] motion-reduce:duration-150 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100",
        visible
          ? "grid-rows-[1fr] translate-x-0 translate-y-0 scale-100 opacity-100 duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
          : cn(
              "grid-rows-[0fr] scale-95 opacity-0 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
              hiddenFrom[position]
            )
      )}
    >
      <div className={cn("min-h-0", visible ? "overflow-visible" : "overflow-hidden")}>
        <div className="pb-2">
          <div className="relative flex w-full items-start gap-3 rounded-lg border bg-popover p-3 text-sm text-popover-foreground shadow-lg">
            {data.render ? (
              <div className="min-w-0 flex-1">{data.render(data.id)}</div>
            ) : (
              <>
                {icon && (
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-md [&_svg]:size-5",
                      iconBox[data.type]
                    )}
                  >
                    {icon}
                  </span>
                )}
                <div className={cn("min-w-0 flex-1", icon ? "py-0.5" : "py-0.5 pl-1")}>
                  <p className="font-semibold text-title">{data.title}</p>
                  {data.description && (
                    <p className="mt-0.5 text-muted-foreground">{data.description}</p>
                  )}
                  {(data.action || data.cancel) && (
                    <div className="mt-2.5 flex items-center gap-2">
                      {data.action && (
                        <button
                          type="button"
                          onClick={() => {
                            data.action?.onClick();
                            close();
                          }}
                          className="cursor-pointer rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground outline-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-primary/90 active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100"
                        >
                          {data.action.label}
                        </button>
                      )}
                      {data.cancel && (
                        <button
                          type="button"
                          onClick={() => {
                            data.cancel?.onClick?.();
                            close();
                          }}
                          className="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-accent hover:text-accent-foreground active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100"
                        >
                          {data.cancel.label}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
            {data.dismissible !== false && (
              <button
                type="button"
                aria-label="Close notification"
                onClick={close}
                className="shrink-0 cursor-pointer rounded-md p-1 text-muted-foreground opacity-70 outline-none transition-[background-color,opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-accent hover:opacity-100 active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <svg {...svg} className="size-3.5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

// ---- toaster -----------------------------------------------------------

const positionClasses: Record<ToastPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

export type ToasterProps = {
  position?: ToastPosition;
  /** Most toasts shown at once per position. Default 3. */
  visibleToasts?: number;
  className?: string;
};

export function Toaster({ position = "bottom-right", visibleToasts = 3, className }: ToasterProps) {
  const all = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const groups = new Map<ToastPosition, ToastData[]>();
  for (const t of all) {
    const p = t.position ?? position;
    groups.set(p, [...(groups.get(p) ?? []), t]);
  }

  return createPortal(
    <section aria-label="Notifications" data-slot="toaster">
      {[...groups].map(([p, list]) => {
        const top = p.startsWith("top");
        // Newest first: at the top for top positions, at the bottom for bottom positions.
        const newestFirst = list.slice(-visibleToasts).reverse();
        return (
          <ol
            key={p}
            data-position={p}
            className={cn(
              // z-[10000] keeps toasts above sticky headers and drawers.
              "pointer-events-none fixed z-[10000] flex w-[calc(100%-2rem)] max-w-sm",
              top ? "flex-col" : "flex-col-reverse",
              positionClasses[p],
              className
            )}
          >
            {newestFirst.map((t) => (
              <ToastItem key={t.id} data={t} position={p} />
            ))}
          </ol>
        );
      })}
    </section>,
    document.body
  );
}

export default Toaster;
