"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GradientAccordionItem {
  /** Unique id. Defaults to the index. */
  id?: string;
  title: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export const gradientPresets = {
  aurora: "linear-gradient(90deg, #22d3ee, #6366f1, #ec4899, #22d3ee)",
  sunset: "linear-gradient(90deg, #f59e0b, #ef4444, #d946ef, #f59e0b)",
  ocean: "linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4)",
  forest: "linear-gradient(90deg, #84cc16, #10b981, #06b6d4, #84cc16)",
  candy: "linear-gradient(90deg, #f472b6, #a78bfa, #60a5fa, #f472b6)",
} as const;

export type GradientPreset = keyof typeof gradientPresets;

export interface GradientAccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: GradientAccordionItem[];
  type?: "single" | "multiple";
  collapsible?: boolean;
  /** Open item ids, for controlled use. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** A preset name, or any CSS gradient such as `linear-gradient(90deg, red, blue, red)`. */
  gradient?: GradientPreset | (string & {});
  /** Soft colored glow behind open items. */
  glow?: boolean;
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function GradientAccordion({
  items,
  type = "single",
  collapsible = true,
  value,
  defaultValue = [],
  onValueChange,
  gradient = "aurora",
  glow = true,
  className,
  style,
  onKeyDown,
  ...props
}: GradientAccordionProps) {
  const baseId = React.useId();
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const open = value ?? inner;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const image = gradient in gradientPresets ? gradientPresets[gradient as GradientPreset] : gradient;

  const toggle = (id: string) => {
    let next: string[];
    if (open.includes(id)) {
      if (type === "single" && !collapsible) return;
      next = open.filter((v) => v !== id);
    } else {
      next = type === "multiple" ? [...open, id] : [id];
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
    const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    e.preventDefault();
    const n = triggers.length;
    const next = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : e.key === "ArrowDown" ? (current + 1) % n : (current - 1 + n) % n;
    triggers[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      data-slot="gradient-accordion"
      className={cn("flex w-full flex-col gap-3", className)}
      style={{ "--g": image, ...style } as React.CSSProperties}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {items.map((item, i) => {
        const id = item.id ?? String(i);
        const isOpen = open.includes(id);
        const triggerId = `${baseId}-trigger-${id}`;
        const panelId = `${baseId}-panel-${id}`;
        return (
          <div
            key={id}
            data-slot="gradient-accordion-item"
            data-open={isOpen}
            className={cn("group/item relative isolate rounded-xl p-px", item.disabled && "opacity-60")}
          >
            {/* soft glow behind the card */}
            {glow && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 -z-10 rounded-xl bg-(image:--g) bg-size-[300%_100%] blur-xl transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                  isOpen ? "opacity-25" : "opacity-0"
                )}
              />
            )}
            {/* gradient border: dim at rest, bright and shifted when open */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 rounded-xl bg-(image:--g) bg-size-[300%_100%] transition-[opacity,background-position] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/item:opacity-80 motion-reduce:transition-[opacity]",
                isOpen ? "bg-position-[100%_0] opacity-100" : "bg-position-[0_0] opacity-45"
              )}
            />
            <div className="relative rounded-[calc(var(--radius-xl)-1px)] bg-card text-card-foreground">
              <div role="heading" aria-level={3} className="m-0">
                <button
                  type="button"
                  id={triggerId}
                  data-accordion-trigger
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  disabled={item.disabled}
                  onClick={() => toggle(id)}
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-[inherit] px-5 py-4 text-left text-base font-medium outline-none transition-colors hover:bg-accent/40 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none"
                >
                  <span className="flex-1">
                    <span
                      className={cn(
                        "transition-colors duration-300",
                        isOpen && "bg-(image:--g) bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
                      )}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 group-aria-expanded:text-white">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-(image:--g) opacity-0 transition-opacity duration-300 group-aria-expanded:opacity-100"
                    />
                    <span className="relative transition-[rotate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-aria-expanded:rotate-180 motion-reduce:transition-none"><Chevron /></span>
                  </span>
                </button>
              </div>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <div
                    className={cn(
                      "px-5 pb-5 leading-relaxed text-muted-foreground transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:transition-[opacity]",
                      isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                    )}
                  >
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default GradientAccordion;
