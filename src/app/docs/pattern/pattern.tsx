"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { gridPatterns } from "./patterns";

/** One background pattern: a CSS style to preview it, and the code to copy. */
export type PatternItem = (typeof gridPatterns)[number];

/* ---------------------------------- Icons ---------------------------------- */

type IconProps = React.SVGProps<SVGSVGElement>;
const base = (p: IconProps) => ({ "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...p });
const CopyIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
);
const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);
const HeartIcon = ({ filled, ...p }: IconProps & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}>
    <path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21.8l8.8-8.8a5.2 5.2 0 0 0 0-7.4z" />
  </svg>
);
const SearchIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const ChevronLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);
const ChevronRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
const CodeIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);

/* --------------------------------- Helpers --------------------------------- */

function useCopy() {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = React.useCallback(async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers or a blocked clipboard: use a hidden text box.
      const t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch {
        return;
      } finally {
        document.body.removeChild(t);
      }
    }
    setCopiedId(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1800);
  }, []);
  return { copiedId, copy };
}

const categoryLabel = (c: string) => c.charAt(0).toUpperCase() + c.slice(1);

const gridVariants = cva("m-0 grid list-none gap-4 p-0 @4xl/pattern:gap-5", {
  variants: {
    columns: {
      2: "@xl/pattern:grid-cols-2",
      3: "@xl/pattern:grid-cols-2 @4xl/pattern:grid-cols-3",
      4: "@xl/pattern:grid-cols-2 @3xl/pattern:grid-cols-3 @5xl/pattern:grid-cols-4",
    },
  },
  defaultVariants: { columns: 4 },
});

const ghost =
  "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-4";

/* ------------------------------ PatternPreview ----------------------------- */

/** A box filled with the pattern. Put your own content inside to see how it looks. */
export function PatternPreview({ pattern, className, children, ...props }: { pattern: Pick<PatternItem, "style"> } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="pattern-preview" className={cn("relative size-full overflow-hidden", className)} style={pattern.style} {...props}>
      {children}
    </div>
  );
}

/* ------------------------------- PatternGallery ---------------------------- */

export interface PatternGalleryProps extends React.HTMLAttributes<HTMLElement> {
  patterns: PatternItem[];
  /** Columns by the width of the gallery. */
  columns?: 2 | 3 | 4;
  /** Show a search field. */
  searchable?: boolean;
  /** Show category buttons. */
  categories?: boolean;
  /** Let people mark favourites. They are kept in this browser. */
  favorites?: boolean;
  /** How many patterns show at first. A "Show more" button adds the same number. */
  pageSize?: number;
  /** Key used to keep favourites in `localStorage`. */
  storageKey?: string;
}

/**
 * A searchable gallery of background patterns. Each card has a button that opens a large preview with
 * the code, a copy button, and an optional favourite button.
 */
export function PatternGallery({ patterns, columns, searchable = true, categories = true, favorites = true, pageSize = 24, storageKey = "sera-pattern-favorites", className, ...props }: PatternGalleryProps) {
  const id = React.useId();
  const { copiedId, copy } = useCopy();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");
  const [limit, setLimit] = React.useState(pageSize);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [favs, setFavs] = React.useState<string[]>([]);
  const lastTrigger = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!favorites) return;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) setFavs(saved.filter((x) => typeof x === "string"));
    } catch {
      /* Storage is blocked or the value is broken. Start with none. */
    }
  }, [favorites, storageKey]);

  const toggleFav = (pid: string) => {
    const next = favs.includes(pid) ? favs.filter((x) => x !== pid) : [...favs, pid];
    setFavs(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Not saved, but it still works for this visit. */
    }
  };

  const cats = Array.from(new Set(patterns.map((p) => p.category)));
  const q = query.trim().toLowerCase();
  const matching = patterns.filter((p) => (category === "all" || (category === "favorites" ? favs.includes(p.id) : p.category === category)) && (!q || p.name.toLowerCase().includes(q)));
  const shown = matching.slice(0, limit);

  // The player moves through everything that matches, not only what is on screen.
  const index = matching.findIndex((p) => p.id === openId);
  const current = index >= 0 ? matching[index] : null;

  const resetLimit = () => setLimit(pageSize);
  const pill = "inline-flex h-8 cursor-pointer items-center whitespace-nowrap rounded-full border px-3 text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none";
  const tabs: [string, string][] = [["all", "All"], ...cats.map((c): [string, string] => [c, categoryLabel(c)]), ...(favorites ? ([["favorites", `Favorites${favs.length ? ` (${favs.length})` : ""}`]] as [string, string][]) : [])];

  return (
    <section data-slot="pattern-gallery" className={cn("@container/pattern w-full text-foreground", className)} {...props}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 @2xl/pattern:px-6">
        {(searchable || categories) && (
          <div className="flex flex-col gap-3 @4xl/pattern:flex-row @4xl/pattern:items-center @4xl/pattern:justify-between">
            {categories && (
              <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] @4xl/pattern:flex-wrap @4xl/pattern:overflow-visible [&::-webkit-scrollbar]:hidden">
                {tabs.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={category === key}
                    onClick={() => {
                      setCategory(key);
                      resetLimit();
                    }}
                    className={cn(pill, category === key ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            {searchable && (
              <div role="search" className="relative order-first w-full @4xl/pattern:order-none @4xl/pattern:max-w-xs">
                <label htmlFor={`${id}-search`} className="sr-only">
                  Search patterns
                </label>
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id={`${id}-search`}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    resetLimit();
                  }}
                  placeholder="Search patterns…"
                  autoComplete="off"
                  className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                />
              </div>
            )}
          </div>
        )}

        <p role="status" className="text-sm text-muted-foreground">
          {matching.length} {matching.length === 1 ? "pattern" : "patterns"}
        </p>

        {matching.length === 0 ? (
          <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">{category === "favorites" ? "No favorites yet. Press the heart on a pattern to keep it here." : "No patterns match your search."}</p>
        ) : (
          <ul role="list" className={gridVariants({ columns })}>
            {shown.map((p) => (
              <li key={p.id} data-slot="pattern-card" className="group/card flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground transition-shadow duration-300 hover:shadow-lg motion-reduce:transition-none">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Preview ${p.name}`}
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setOpenId(p.id);
                  }}
                  className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
                >
                  <span aria-hidden="true" className="block size-full transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover/card:scale-105 motion-reduce:transition-none" style={p.style} />
                  {p.badge === "New" && <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground shadow">New</span>}
                </button>
                <div className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{categoryLabel(p.category)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {favorites && (
                      <button
                        type="button"
                        aria-pressed={favs.includes(p.id)}
                        aria-label={`Favorite ${p.name}`}
                        onClick={() => toggleFav(p.id)}
                        className={cn(ghost, "size-8 px-0", favs.includes(p.id) && "border-rose-500/40 text-rose-500")}
                      >
                        <HeartIcon filled={favs.includes(p.id)} />
                      </button>
                    )}
                    <button type="button" onClick={() => copy(p.id, p.code)} aria-label={copiedId === p.id ? `Copied ${p.name}` : `Copy code of ${p.name}`} className={ghost}>
                      {copiedId === p.id ? <CheckIcon /> : <CopyIcon />}
                      {copiedId === p.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {matching.length > shown.length && (
          <button type="button" onClick={() => setLimit((l) => l + pageSize)} className={cn(ghost, "mx-auto h-10 px-6")}>
            Show more ({matching.length - shown.length} left)
          </button>
        )}
      </div>

      <PatternDialog
        pattern={current}
        position={current ? `${index + 1} of ${matching.length}` : undefined}
        copied={!!current && copiedId === current.id}
        onCopy={() => current && copy(current.id, current.code)}
        onClose={() => {
          setOpenId(null);
          lastTrigger.current?.focus();
        }}
        onPrevious={matching.length > 1 ? () => setOpenId(matching[(index - 1 + matching.length) % matching.length].id) : undefined}
        onNext={matching.length > 1 ? () => setOpenId(matching[(index + 1) % matching.length].id) : undefined}
      />
    </section>
  );
}

/* ------------------------------- PatternDialog ----------------------------- */

export interface PatternDialogProps {
  /** The pattern to show. Pass `null` to close. */
  pattern: PatternItem | null;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onCopy?: () => void;
  copied?: boolean;
  /** Text such as "3 of 40". */
  position?: string;
}

/**
 * A large preview made with the native `dialog` element: the browser keeps focus inside, closes it
 * with Escape and hides the page behind it from screen readers. It can show the code under the preview.
 */
export function PatternDialog({ pattern, onClose, onPrevious, onNext, onCopy, copied, position }: PatternDialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  const last = React.useRef<PatternItem | null>(null);
  const [showCode, setShowCode] = React.useState(false);
  if (pattern) last.current = pattern;
  const shown = pattern ?? last.current;

  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (pattern && !d.open) d.showModal();
    else if (!pattern && d.open) d.close();
  }, [pattern]);

  // Lock page scroll only while the dialog is open (not on every pattern change).
  const isOpen = !!pattern;
  React.useEffect(() => {
    if (!isOpen) return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => {
      el.style.overflow = prev;
    };
  }, [isOpen]);

  if (!shown) return null;
  const nav = "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4";

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-slot="pattern-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        const typing = (e.target as HTMLElement).tagName === "PRE";
        if (e.key === "ArrowLeft" && onPrevious && !typing) onPrevious();
        if (e.key === "ArrowRight" && onNext && !typing) onNext();
      }}
      className="m-auto max-h-[94vh] transition-[opacity,scale] duration-200 ease-out starting:open:scale-95 starting:open:opacity-0 motion-reduce:transition-none w-[min(72rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[94vh] flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
          <div className="min-w-0">
            <h2 id={titleId} className="truncate text-base font-semibold">
              {shown.name}
            </h2>
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {categoryLabel(shown.category)}
              {position ? ` · ${position}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onCopy} className={ghost}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? "Copied" : "Copy code"}
            </button>
            <button type="button" aria-expanded={showCode} onClick={() => setShowCode((s) => !s)} className={ghost}>
              <CodeIcon />
              {showCode ? "Hide code" : "Show code"}
            </button>
            {onPrevious && (
              <button type="button" onClick={onPrevious} aria-label="Previous pattern" className={nav}>
                <ChevronLeftIcon />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Next pattern" className={nav}>
                <ChevronRightIcon />
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close" className={nav}>
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="h-[56vh] min-h-64 w-full" style={shown.style} role="img" aria-label={`Preview of the ${shown.name} pattern`} />
          {showCode && (
            <pre tabIndex={0} className="max-h-64 overflow-auto border-t bg-muted/40 p-4 text-xs leading-relaxed outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50">
              <code>{shown.code}</code>
            </pre>
          )}
        </div>
      </div>
    </dialog>
  );
}

export { gridVariants as patternGridVariants };
export default PatternGallery;
