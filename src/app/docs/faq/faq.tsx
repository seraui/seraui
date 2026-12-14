"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ----------------------------------- Faq ----------------------------------- */

/** The section. It measures its own width, so the layout also fits a narrow column. */
export const Faq = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, children, ...props }, ref) => (
  <section ref={ref} data-slot="faq" className={cn("@container/faq w-full bg-background text-foreground", className)} {...props}>
    <div className="mx-auto w-full max-w-5xl px-4 py-12 @2xl/faq:px-6 @2xl/faq:py-16">{children}</div>
  </section>
));
Faq.displayName = "Faq";

export interface FaqHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The element for the title. Use `div` when the page already has the headings it needs. */
  as?: "h1" | "h2" | "h3" | "div";
  /** `center` for a stacked section, `left` for the side column of `FaqSplit`. */
  align?: "center" | "left";
}

export function FaqHeader({ title, description, as: Tag = "h2", align = "center", className, children, ...props }: FaqHeaderProps) {
  return (
    <div data-slot="faq-header" className={cn("flex flex-col gap-4", align === "center" ? "mx-auto mb-10 max-w-2xl items-center text-center" : "items-start text-left", className)} {...props}>
      <Tag className="text-balance text-3xl font-bold tracking-tight @2xl/faq:text-4xl" {...(Tag === "div" ? { role: "heading", "aria-level": 2 } : {})}>
        {title}
      </Tag>
      {description && <p className="text-pretty text-base text-muted-foreground @2xl/faq:text-lg">{description}</p>}
      {children}
    </div>
  );
}

/** A two-column layout: the side content on the left (it sticks while you scroll), the list on the right. One column when narrow. */
export function FaqSplit({ aside, className, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { aside: React.ReactNode }) {
  return (
    <div data-slot="faq-split" className={cn("grid gap-10 @3xl/faq:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl/faq:gap-14", className)} {...props}>
      <div className="@3xl/faq:sticky @3xl/faq:top-6 @3xl/faq:self-start">{aside}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* --------------------------------- FaqList --------------------------------- */

export interface FaqItem {
  /** Unique id. Defaults to the position in the list. */
  id?: string;
  question: string;
  /** Text or any content, such as links. */
  answer: React.ReactNode;
  /** Used for the category buttons and for search. */
  category?: string;
  /** Extra words that search should match, for an answer that is not plain text. */
  keywords?: string;
}

const listVariants = cva("", {
  variants: {
    variant: {
      /** Lines between the questions. */
      divided: "divide-y border-y",
      /** Each question in its own card. */
      cards: "flex flex-col gap-3",
      /** Like divided, with a large number before each question. */
      numbered: "divide-y border-y",
    },
  },
  defaultVariants: { variant: "divided" },
});

export interface FaqListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">, VariantProps<typeof listVariants> {
  items: FaqItem[];
  /** `single` keeps one answer open at a time. `multiple` lets any number be open. */
  type?: "single" | "multiple";
  /** Ids of the answers that start open. A position works as an id when an item has none. */
  defaultValue?: string[];
  /** Ids of the open answers, for controlled use. Pair with `onValueChange`. */
  value?: string[];
  /** Called with the new list of open ids. */
  onValueChange?: (value: string[]) => void;
  /** Show a search field. */
  searchable?: boolean;
  /** Show buttons to filter by `category`. */
  categories?: boolean;
  /** Element of each question: use `div` when the page already has the headings it needs. */
  as?: "h3" | "h4" | "div";
  searchLabel?: string;
  emptyText?: string;
}

const chevronPath = "M6 9l6 6 6-6";

/** Strong ease-out: responds at once, settles gently. */
const ease = "ease-[cubic-bezier(0.23,1,0.32,1)]";

/** The questions and answers. Each question is a button that opens its answer; arrow keys, Home and End move between them. */
export function FaqList({
  items,
  type = "single",
  defaultValue,
  value,
  onValueChange,
  variant,
  searchable = false,
  categories = false,
  as: Tag = "h3",
  searchLabel = "Search questions",
  emptyText = "No questions match your search.",
  className,
  ...props
}: FaqListProps) {
  const base = React.useId();
  const [inner, setInner] = React.useState<string[]>(defaultValue ?? []);
  const open = value ?? inner;
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string | null>(null);
  const root = React.useRef<HTMLDivElement>(null);

  const all = items.map((it, i) => ({ ...it, key: it.id ?? String(i + 1), number: i + 1 }));
  const cats = Array.from(new Set(items.map((i) => i.category).filter(Boolean))) as string[];
  const q = query.trim().toLowerCase();
  const shown = all.filter((it) => {
    if (category && it.category !== category) return false;
    if (!q) return true;
    const hay = `${it.question} ${typeof it.answer === "string" ? it.answer : ""} ${it.keywords ?? ""}`.toLowerCase();
    return hay.includes(q);
  });

  const toggle = (key: string) => {
    const next = open.includes(key) ? open.filter((k) => k !== key) : type === "single" ? [key] : [...open, key];
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const buttons = Array.from(root.current?.querySelectorAll<HTMLButtonElement>("[data-faq-trigger]") ?? []);
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? buttons.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  };

  const v = variant ?? "divided";
  const pill = "inline-flex h-8 cursor-pointer items-center rounded-full border px-3 text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none";

  return (
    <div data-slot="faq-list" className={cn("flex flex-col gap-6", className)} {...props}>
      {(searchable || (categories && cats.length > 0)) && (
        <div className="flex flex-col gap-4">
          {searchable && (
            <div role="search" className="relative">
              <label htmlFor={`${base}-search`} className="sr-only">
                {searchLabel}
              </label>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id={`${base}-search`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`${searchLabel}…`}
                autoComplete="off"
                className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>
          )}
          {categories && cats.length > 0 && (
            <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
              {[null, ...cats].map((c) => (
                <button
                  key={c ?? "all"}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={cn(pill, category === c ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
                >
                  {c ?? "All"}
                </button>
              ))}
            </div>
          )}
          <p role="status" className="sr-only">
            {q || category ? `${shown.length} ${shown.length === 1 ? "question" : "questions"} found` : ""}
          </p>
        </div>
      )}

      {shown.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <div ref={root} onKeyDown={onKeyDown} className={listVariants({ variant })}>
          {shown.map((it) => {
            const isOpen = open.includes(it.key);
            const tid = `${base}-t-${it.key}`;
            const pid = `${base}-p-${it.key}`;
            return (
              <div
                key={it.key}
                data-slot="faq-item"
                data-state={isOpen ? "open" : "closed"}
                className={cn(v === "cards" && "rounded-xl border bg-card text-card-foreground transition-[box-shadow,border-color] duration-200 data-[state=open]:border-ring/40 data-[state=open]:shadow-md motion-reduce:transition-none")}
              >
                <Tag className="m-0" {...(Tag === "div" ? { role: "heading", "aria-level": 3 } : {})}>
                  <button
                    id={tid}
                    type="button"
                    data-faq-trigger
                    aria-expanded={isOpen}
                    aria-controls={pid}
                    onClick={() => toggle(it.key)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-4 text-left text-base font-medium outline-none transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none",
                      v === "cards" ? "rounded-xl px-5 py-4" : "rounded-md px-1 py-5 @2xl/faq:px-2"
                    )}
                  >
                    {v === "numbered" && <span aria-hidden="true" className="w-8 shrink-0 text-sm font-semibold tabular-nums text-muted-foreground">{String(it.number).padStart(2, "0")}</span>}
                    <span className="flex-1 text-pretty">{it.question}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={cn("size-5 shrink-0 text-muted-foreground transition-transform duration-200", ease, "motion-reduce:transition-none", isOpen && "rotate-180")}
                    >
                      <path d={chevronPath} />
                    </svg>
                  </button>
                </Tag>
                <div
                  id={pid}
                  role="region"
                  aria-labelledby={tid}
                  inert={!isOpen}
                  className={cn("grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none", ease, isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <div className={cn("text-pretty text-sm leading-relaxed text-muted-foreground @2xl/faq:text-base", v === "cards" ? "px-5 pb-5" : "px-1 pb-5 @2xl/faq:px-2", v === "numbered" && "pl-13 @2xl/faq:pl-15")}>{it.answer}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------- FaqContact ------------------------------- */

export interface FaqContactProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Link for the button, such as `mailto:` or `/contact`. */
  href: string;
  label?: string;
}

/** A box for readers who did not find their answer. */
export function FaqContact({ title = "Still have questions?", description = "We usually reply within one working day.", href, label = "Contact support", className, ...props }: FaqContactProps) {
  return (
    <div data-slot="faq-contact" className={cn("flex flex-col items-start gap-4 rounded-xl border bg-muted/40 p-5 @xl/faq:flex-row @xl/faq:items-center @xl/faq:justify-between", className)} {...props}>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <a
        href={href}
        className="inline-flex h-9 shrink-0 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-colors hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {label}
      </a>
    </div>
  );
}

export { listVariants as faqListVariants };
export default Faq;
