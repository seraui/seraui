"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export interface FancyAccordionItem {
  /** Unique id. Defaults to the index. */
  id?: string;
  title: React.ReactNode;
  content: React.ReactNode;
  /** Replaces the number in the badge, for example an icon. */
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface FancyAccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: FancyAccordionItem[];
  type?: "single" | "multiple";
  collapsible?: boolean;
  /** Open item ids, for controlled use. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Color of the badge, accent bar and glow. */
  accent?: "primary" | "blue" | "violet" | "emerald" | "rose" | "amber";
  /** Show 01, 02, 03 in the badge when an item has no `badge`. */
  numbered?: boolean;
}

export const fancyItemVariants = cva(
  "group/item relative overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs transition-[box-shadow,border-color,translate] duration-300 hover:-translate-y-px hover:shadow-md data-[open=true]:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0",
  {
    variants: {
      accent: {
        primary: "data-[open=true]:border-primary/40 [--fx:var(--color-primary)]",
        blue: "data-[open=true]:border-blue-500/40 [--fx:var(--color-blue-500)]",
        violet: "data-[open=true]:border-violet-500/40 [--fx:var(--color-violet-500)]",
        emerald: "data-[open=true]:border-emerald-500/40 [--fx:var(--color-emerald-500)]",
        rose: "data-[open=true]:border-rose-500/40 [--fx:var(--color-rose-500)]",
        amber: "data-[open=true]:border-amber-500/40 [--fx:var(--color-amber-500)]",
      },
    },
    defaultVariants: { accent: "primary" },
  }
);

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function FancyAccordion({
  items,
  type = "single",
  collapsible = true,
  value,
  defaultValue = [],
  onValueChange,
  accent = "primary",
  numbered = true,
  className,
  onKeyDown,
  ...props
}: FancyAccordionProps) {
  const baseId = React.useId();
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const open = value ?? inner;
  // single mode never shows more than one open item, even with a stale value
  const openIds = type === "single" ? open.slice(0, 1) : open;
  const rootRef = React.useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    let next: string[];
    if (openIds.includes(id)) {
      if (type === "single" && !collapsible) return;
      next = openIds.filter((v) => v !== id);
    } else {
      next = type === "multiple" ? [...openIds, id] : [id];
    }
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const triggers = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]:not(:disabled)") ?? []
    );
    const current = triggers.indexOf(e.target as HTMLButtonElement);
    if (current === -1) return;
    e.preventDefault();
    const n = triggers.length;
    const next = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : e.key === "ArrowDown" ? (current + 1) % n : (current - 1 + n) % n;
    triggers[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      data-slot="fancy-accordion"
      className={cn("flex w-full flex-col gap-3", className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {items.map((item, i) => {
        const id = item.id ?? String(i);
        const isOpen = openIds.includes(id);
        const triggerId = `${baseId}-trigger-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        const badge = item.badge ?? (numbered ? String(i + 1).padStart(2, "0") : null);
        return (
          <div key={id} data-slot="fancy-accordion-item" data-open={isOpen} className={fancyItemVariants({ accent })}>
            {/* accent bar on the left */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-0 left-0 w-1 origin-top bg-(--fx) transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                isOpen ? "scale-y-100" : "scale-y-0"
              )}
            />
            {/* soft glow from the accent color */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_0%,color-mix(in_oklab,var(--fx)_14%,transparent),transparent_60%)] transition-opacity duration-200 motion-reduce:transition-none",
                isOpen ? "opacity-100" : "opacity-0"
              )}
            />
            <div role="heading" aria-level={3} className="relative m-0">
              <button
                type="button"
                id={triggerId}
                data-accordion-trigger
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(id)}
                className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl px-5 py-4 text-left text-base font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
              >
                {badge !== null && (
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-xs font-semibold tabular-nums text-muted-foreground transition-[background-color,color,scale] duration-200 motion-reduce:transition-none group-aria-expanded:scale-105 group-aria-expanded:bg-(--fx) group-aria-expanded:text-white [&_svg]:size-4"
                  >
                    {badge}
                  </span>
                )}
                <span className="flex-1">{item.title}</span>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground transition-[rotate,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none group-aria-expanded:rotate-180 group-aria-expanded:border-transparent group-aria-expanded:bg-(--fx) group-aria-expanded:text-white">
                  <Chevron />
                </span>
              </button>
            </div>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "relative grid transition-[grid-template-rows] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div
                  className={cn(
                    "px-5 pb-5 leading-relaxed text-muted-foreground transition-[opacity,translate] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                    badge !== null && "sm:pl-[4.25rem]",
                    isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FancyAccordion;
