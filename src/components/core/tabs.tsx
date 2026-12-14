"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type TabItem = {
  id: string | number;
  name: string;
  content: React.ReactNode;
  /** Shown before the name. */
  icon?: React.ReactNode;
  /** A small count shown after the name. */
  badge?: number;
  disabled?: boolean;
};

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items?: TabItem[];
  /** Selected tab id, for controlled use. */
  value?: string | number;
  /** First selected tab id, for uncontrolled use. Defaults to the first tab. */
  defaultValue?: string | number;
  onValueChange?: (id: string | number) => void;
  /** `underline` slides a line under the tab. `pill` slides a raised pill behind it. */
  variant?: "underline" | "pill";
  /** Make the tabs share the full width. */
  fullWidth?: boolean;
}

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  instant?: boolean;
}

function Panel({ instant = false, children, className, ...props }: PanelProps) {
  return (
    <div
      {...props}
      className={cn(
        !instant &&
          "transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:translate-y-1.5 starting:opacity-0 motion-reduce:duration-150 motion-reduce:starting:translate-y-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export default function Tabs({
  items = [],
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = "underline",
  fullWidth = false,
  className,
  ...props
}: TabsProps) {
  const [inner, setInner] = React.useState<string | number | undefined>(
    defaultValue ?? items.find((t) => !t.disabled)?.id
  );
  const selected = valueProp ?? inner;
  const listRef = React.useRef<HTMLDivElement>(null);
  const baseId = React.useId();
  const [marker, setMarker] = React.useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = React.useState(false);
  const [instant, setInstant] = React.useState(false);
  const didMountRef = React.useRef(false);

  const select = (id: string | number) => {
    if (id === selected) return;
    if (valueProp === undefined) setInner(id);
    onValueChange?.(id);
  };

  // The indicator slides to the selected tab. It reads that tab's position.
  const measure = React.useCallback(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (el) setMarker({ left: el.offsetLeft, width: el.offsetWidth });
  }, []);

  React.useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  React.useLayoutEffect(() => {
    measure();
    if (!ready) {
      const frame = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(frame);
    }
  }, [measure, ready, selected, variant, fullWidth, items]);

  // Keep the selected tab in view when the list scrolls sideways.
  React.useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    listRef.current
      ?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []
    );
    if (!buttons.length) return;
    e.preventDefault();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = current;
    if (e.key === "ArrowRight") next = (current + 1) % buttons.length;
    if (e.key === "ArrowLeft") next = current <= 0 ? buttons.length - 1 : current - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    setInstant(true);
    buttons[next].focus();
    buttons[next].click();
  };

  const active = items.find((t) => t.id === selected);
  const pill = variant === "pill";

  return (
    <div
      data-slot="tabs"
      className={cn(
        "w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className={cn(
          "relative flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          pill ? "gap-1 bg-muted/50 p-1.5" : "border-b border-border bg-muted/30"
        )}
      >
        {marker && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-0 motion-reduce:transition-none",
              pill
                ? "inset-y-1.5 rounded-lg bg-background shadow-sm ring-1 ring-border"
                : "bottom-0 h-0.5 rounded-full bg-primary",
              ready && !instant && "transition-[transform,width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
            )}
            style={{ transform: `translateX(${marker.left}px)`, width: marker.width }}
          />
        )}
        {items.map((tab) => {
          const isActive = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onPointerDown={() => setInstant(false)}
              onClick={() => select(tab.id)}
              className={cn(
                "relative z-10 flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium outline-none transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:active:scale-100 motion-reduce:active:scale-100",
                "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
                pill ? "rounded-lg px-4 py-2" : "px-5 py-3.5",
                fullWidth && "flex-1",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground disabled:hover:text-muted-foreground"
              )}
            >
              {tab.icon && <span className="flex size-4 items-center justify-center [&_svg]:size-4">{tab.icon}</span>}
              {tab.name}
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
                    isActive ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {active && (
        <Panel
          key={active.id}
          instant={instant}
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className="p-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 md:p-8"
        >
          {active.content}
        </Panel>
      )}
    </div>
  );
}

export { Tabs };
