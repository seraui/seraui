"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface VerticalTab {
  value: string;
  label: string;
  icon: React.ReactNode;
  /** A count shown at the end of the tab. */
  badge?: number;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface VerticalTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tabs: VerticalTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

function VerticalTabs({
  tabs,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: VerticalTabsProps) {
  const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.value);
  const selected = valueProp ?? inner;
  const listRef = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const [marker, setMarker] = React.useState<{ top: number; height: number } | null>(null);
  const [ready, setReady] = React.useState(false);

  const select = (next: string) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  // The highlight glides between tabs. It reads the active tab's position.
  const measure = React.useCallback(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (el) setMarker({ top: el.offsetTop, height: el.offsetHeight });
  }, []);

  React.useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [measure, selected, tabs.length]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []
    );
    if (!buttons.length) return;
    e.preventDefault();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = current;
    if (e.key === "ArrowDown") next = (current + 1) % buttons.length;
    if (e.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    buttons[next].click();
  };

  const active = tabs.find((t) => t.value === selected);

  return (
    <div
      data-slot="vertical-tabs"
      className={cn(
        "relative flex min-h-72 w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    >
      {/* A soft glow in the corner of the panel, tinted by the theme. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div
        ref={listRef}
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="relative flex w-56 shrink-0 flex-col gap-1 border-r border-border bg-muted/30 p-3 sm:w-64"
      >
        {marker && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-3 rounded-xl bg-background shadow-sm ring-1 ring-border motion-reduce:transition-none",
              ready && "transition-[top,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            )}
            style={{ top: marker.top, height: marker.height }}
          >
            <span className="absolute inset-y-2.5 -left-1.5 w-1 rounded-full bg-primary" />
          </span>
        )}
        {tabs.map((tab) => {
          const isActive = tab.value === selected;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.value}`}
              aria-selected={isActive}
              aria-controls={`${id}-panel-${tab.value}`}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.value)}
              className={cn(
                "group relative z-10 flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm font-medium outline-none transition-colors duration-200",
                "focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 [&_svg]:size-4",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-foreground"
                )}
              >
                {tab.icon}
              </span>
              <span className="truncate">{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    "ml-auto min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums transition-colors duration-200",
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

      <div className="relative min-w-0 flex-1 p-6">
        {active && (
          <div
            key={active.value}
            role="tabpanel"
            id={`${id}-panel-${active.value}`}
            aria-labelledby={`${id}-tab-${active.value}`}
            tabIndex={0}
            className="animate-tab-panel-in rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:animate-none"
          >
            {active.content}
          </div>
        )}
      </div>
    </div>
  );
}

export { VerticalTabs };
export default VerticalTabs;
