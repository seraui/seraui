"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const retroAccordionAccents = {
  green: "#00ff84",
  pink: "#ff7ac6",
  yellow: "#ffe14d",
  blue: "#5cc8ff",
  purple: "#b794ff",
  orange: "#ff9f43",
} as const;

type Ctx = {
  values: string[];
  toggle: (value: string) => void;
  rootRef: React.RefObject<HTMLDivElement | null>;
};
const AccordionCtx = React.createContext<Ctx | null>(null);
const ItemCtx = React.createContext<{ value: string; disabled: boolean; triggerId: string; contentId: string } | null>(null);

function useAccordion() {
  const c = React.useContext(AccordionCtx);
  if (!c) throw new Error("Accordion parts must be used inside <Accordion>");
  return c;
}
function useItem() {
  const c = React.useContext(ItemCtx);
  if (!c) throw new Error("AccordionTrigger and AccordionContent must be used inside <AccordionItem>");
  return c;
}

interface BaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** A preset name, or any CSS colour, for the open header and the plus sign. */
  accent?: keyof typeof retroAccordionAccents | (string & {});
}
export type AccordionProps = BaseProps &
  (
    | { type?: "single"; collapsible?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void }
    | { type: "multiple"; collapsible?: never; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void }
  );

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(function Accordion(props, forwardedRef) {
  const { accent = "green", className, style, children, type = "single", collapsible = true, value, defaultValue, onValueChange, ...rest } = props as BaseProps & {
    type?: "single" | "multiple";
    collapsible?: boolean;
    value?: string | string[] | null;
    defaultValue?: string | string[] | null;
    onValueChange?: (v: never) => void;
  };

  const toArray = (v: string | string[] | null | undefined) => (v == null ? [] : Array.isArray(v) ? v : [v]);
  const [inner, setInner] = React.useState<string[]>(toArray(defaultValue));
  const values = value !== undefined ? toArray(value) : inner;

  const rootRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(forwardedRef, () => rootRef.current as HTMLDivElement);

  const toggle = (v: string) => {
    const open = values.includes(v);
    if (open && type === "single" && !collapsible) return;
    let next: string[];
    if (type === "multiple") next = open ? values.filter((x) => x !== v) : [...values, v];
    else next = open ? [] : [v];
    if (value === undefined) setInner(next);
    (onValueChange as ((x: unknown) => void) | undefined)?.(type === "multiple" ? next : (next[0] ?? null));
  };

  const color = accent in retroAccordionAccents ? retroAccordionAccents[accent as keyof typeof retroAccordionAccents] : accent;

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    rest.onKeyDown?.(e);
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const list = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-trigger"]:not(:disabled)') ?? []);
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
    list[next]?.focus();
  };

  return (
    <AccordionCtx.Provider value={{ values, toggle, rootRef }}>
      <div
        ref={rootRef}
        data-slot="accordion"
        {...rest}
        onKeyDown={onKeyDown}
        className={cn("flex w-full flex-col gap-4 [--retro:#000] dark:[--retro:#fff]", className)}
        style={{ "--accent": color, ...style } as React.CSSProperties}
      >
        {children}
      </div>
    </AccordionCtx.Provider>
  );
});

export const AccordionItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value: string; disabled?: boolean }>(
  function AccordionItem({ value, disabled = false, className, children, ...props }, ref) {
    const { values } = useAccordion();
    const uid = React.useId();
    const open = values.includes(value);
    return (
      <ItemCtx.Provider value={{ value, disabled, triggerId: `${uid}-trigger`, contentId: `${uid}-content` }}>
        <div
          ref={ref}
          data-slot="accordion-item"
          data-state={open ? "open" : "closed"}
          className={cn(
            "border-2 border-(--retro) bg-white text-black shadow-[4px_4px_0_0_var(--retro)] transition-[box-shadow,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:bg-neutral-900 dark:text-white motion-reduce:transition-none",
            "data-[state=open]:translate-x-0.5 data-[state=open]:translate-y-0.5 data-[state=open]:shadow-[2px_2px_0_0_var(--retro)]",
            disabled && "opacity-60",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ItemCtx.Provider>
    );
  }
);

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { /** Heading level of the title, for the page outline. */ level?: 2 | 3 | 4 | 5 | 6 }
>(function AccordionTrigger({ className, children, level = 3, ...props }, ref) {
  const { values, toggle } = useAccordion();
  const { value, disabled, triggerId, contentId } = useItem();
  const open = values.includes(value);
  return (
    <div role="heading" aria-level={level} className="m-0">
      <button
        ref={ref}
        id={triggerId}
        data-slot="accordion-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        disabled={disabled}
        onClick={() => toggle(value)}
        className={cn(
          "group/trigger flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left font-mono text-base font-bold outline-none transition-colors duration-150",
          "[@media(hover:hover)]:hover:bg-(--accent)/40 aria-expanded:bg-(--accent) aria-expanded:text-black",
          "focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/70 disabled:cursor-not-allowed",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <span
          aria-hidden="true"
          className="relative flex size-7 shrink-0 items-center justify-center border-2 border-(--retro) bg-(--accent) text-black transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-enabled/trigger:group-active/trigger:scale-95 motion-reduce:transition-none"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" className="size-4">
            <path d="M5 12h14" />
            <path d="M12 5v14" className={cn("origin-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", open && "rotate-90 opacity-0")} />
          </svg>
        </span>
      </button>
    </div>
  );
});

export const AccordionContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function AccordionContent(
  { className, children, ...props },
  ref
) {
  const { values } = useAccordion();
  const { value, triggerId, contentId } = useItem();
  const open = values.includes(value);
  return (
    <div
      ref={ref}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      data-slot="accordion-content"
      data-state={open ? "open" : "closed"}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
      {...props}
    >
      <div className="overflow-hidden">
        <div
          className={cn(
            "border-t-2 border-(--retro) px-4 py-4 text-sm text-neutral-700 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:text-neutral-300",
            open ? "opacity-100" : "opacity-0",
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
});

export {
  Accordion as RetroAccordion,
  AccordionItem as RetroAccordionItem,
  AccordionTrigger as RetroAccordionTrigger,
  AccordionContent as RetroAccordionContent,
};

export default Accordion;
