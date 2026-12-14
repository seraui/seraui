"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  /** Unique id. Defaults to the index. */
  id?: string;
  title: React.ReactNode;
  content: React.ReactNode;
  /** Optional icon shown before the title. */
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: AccordionItemData[];
  /** `single` keeps one item open, `multiple` lets several stay open. */
  type?: "single" | "multiple";
  /** In `single` mode, allow closing the open item. */
  collapsible?: boolean;
  /** Open item ids, for controlled use. */
  value?: string[];
  /** Item ids open at first. */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  variant?: "default" | "separated" | "flush";
  size?: "sm" | "default" | "lg";
  /** Icon on the right side of each item. */
  indicator?: "chevron" | "plus";
}

export const accordionVariants = cva("w-full", {
  variants: {
    variant: {
      default: "overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs",
      separated: "flex flex-col gap-3",
      flush: "",
    },
  },
  defaultVariants: { variant: "default" },
});

const itemVariants = cva("transition-colors", {
  variants: {
    variant: {
      default: "border-b last:border-b-0",
      separated:
        "overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs data-[open=true]:border-ring/40 data-[open=true]:shadow-sm",
      flush: "border-b",
    },
  },
  defaultVariants: { variant: "default" },
});

const triggerVariants = cva(
  "group flex w-full cursor-pointer items-center gap-3 text-left font-medium outline-none transition-colors hover:bg-accent/50 focus-visible:z-10 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "px-3 py-2.5 text-sm",
        default: "px-4 py-3.5 text-base",
        lg: "px-5 py-4.5 text-lg",
      },
    },
    defaultVariants: { size: "default" },
  }
);

const panelPad = {
  sm: "px-3 pb-3 text-sm",
  default: "px-4 pb-4 text-[0.95rem]",
  lg: "px-5 pb-5 text-base",
} as const;

const iconPad = { sm: "pl-10", default: "pl-12", lg: "pl-14" } as const;

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none group-aria-expanded:rotate-180">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Plus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none group-aria-expanded:rotate-45">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Accordion({
  items,
  type = "single",
  collapsible = true,
  value,
  defaultValue = [],
  onValueChange,
  variant = "default",
  size = "default",
  indicator = "chevron",
  className,
  onKeyDown,
  ...props
}: AccordionProps) {
  const baseId = React.useId();
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const raw = value ?? inner;
  const open = type === "single" ? raw.slice(0, 1) : raw;
  const rootRef = React.useRef<HTMLDivElement>(null);

  const idOf = (item: AccordionItemData, i: number) => item.id ?? String(i);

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
    if (e.defaultPrevented) return;
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const triggers = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]:not(:disabled)") ?? []
    );
    const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    e.preventDefault();
    const last = triggers.length - 1;
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowDown" ? (current + 1) % triggers.length : (current - 1 + triggers.length) % triggers.length;
    triggers[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      data-slot="accordion"
      className={cn(accordionVariants({ variant }), className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {items.map((item, i) => {
        const id = idOf(item, i);
        const isOpen = open.includes(id);
        const triggerId = `${baseId}-trigger-${id}`;
        const panelId = `${baseId}-panel-${id}`;
        return (
          <div key={id} data-slot="accordion-item" data-open={isOpen} className={itemVariants({ variant })}>
            <div role="heading" aria-level={3} className="m-0">
              <button
                type="button"
                id={triggerId}
                data-accordion-trigger
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-disabled={isOpen && type === "single" && !collapsible ? true : undefined}
                disabled={item.disabled}
                onClick={() => toggle(id)}
                className={triggerVariants({ size })}
              >
                {item.icon && (
                  <span className="flex shrink-0 items-center text-muted-foreground transition-colors motion-reduce:transition-none group-aria-expanded:text-primary [&_svg]:size-5" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="flex-1">{item.title}</span>
                <span className="flex shrink-0 items-center text-muted-foreground">
                  {indicator === "plus" ? <Plus /> : <Chevron />}
                </span>
              </button>
            </div>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div
                  className={cn(
                    "pt-0 leading-relaxed text-muted-foreground transition-[opacity,translate] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                    panelPad[size],
                    item.icon && iconPad[size],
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

export default Accordion;
