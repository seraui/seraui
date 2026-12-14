"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FancyTabItem {
  id: string | number;
  name: string;
  /** Shown before the name. An emoji or an icon. */
  icon?: React.ReactNode;
  /** A small line under the name. Shown in the side layout only. */
  description?: string;
  /** A count shown at the end of the tab. */
  badge?: number;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface FancyTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: FancyTabItem[];
  value?: string | number;
  defaultValue?: string | number;
  onValueChange?: (id: string | number) => void;
  /** `auto` puts the tabs on the side from the sm breakpoint up, and in a row below it. */
  orientation?: "auto" | "vertical" | "horizontal";
  /** Tailwind gradient classes for the selected tab, such as `from-pink-500 to-orange-500`. */
  gradient?: string;
  /** A soft colored glow behind the selected tab. */
  glow?: boolean;
  /** Swipe the content left or right on a touch screen to change tab. */
  swipe?: boolean;
  /** Show a spinner over the content for this many milliseconds after each change. */
  loadingDelay?: number;
  /** Height of the content area in pixels. Leave empty to fit the content. */
  contentHeight?: number;
}

// Pick a class string for the three layouts.
const pick = (o: FancyTabsProps["orientation"], auto: string, vertical: string, horizontal: string) =>
  o === "vertical" ? vertical : o === "horizontal" ? horizontal : auto;

function Panel({
  direction,
  vertical,
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { direction: 1 | -1; vertical: boolean }) {
  // Starts a little way off, in the direction of the tab order, then settles.
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const from = vertical ? (direction === 1 ? "translate-y-3" : "-translate-y-3") : direction === 1 ? "translate-x-3" : "-translate-x-3";
  return (
    <div
      {...props}
      className={cn(
        "transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0",
        shown ? "translate-x-0 translate-y-0 opacity-100" : cn(from, "opacity-0"),
        className
      )}
    >
      {children}
    </div>
  );
}

function FancyTabs({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  orientation = "auto",
  gradient = "from-indigo-600 to-purple-600",
  glow = true,
  swipe = true,
  loadingDelay = 0,
  contentHeight,
  className,
  ...props
}: FancyTabsProps) {
  const [inner, setInner] = React.useState<string | number | undefined>(
    defaultValue ?? items.find((t) => !t.disabled)?.id
  );
  const selected = valueProp ?? inner;
  const index = items.findIndex((t) => t.id === selected);
  const listRef = React.useRef<HTMLDivElement>(null);
  const baseId = React.useId();
  const [box, setBox] = React.useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [ready, setReady] = React.useState(false);
  const [wide, setWide] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const prevSelected = React.useRef(selected);
  const touch = React.useRef<{ x: number; y: number } | null>(null);

  // Which way did the selection move? The content slides in from that side.
  const [track, setTrack] = React.useState<{ index: number; dir: 1 | -1 }>({ index, dir: 1 });
  if (track.index !== index) setTrack({ index, dir: index > track.index ? 1 : -1 });

  const select = React.useCallback(
    (id: string | number) => {
      if (valueProp === undefined) setInner(id);
      onValueChange?.(id);
    },
    [valueProp, onValueChange]
  );

  React.useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const vertical = orientation === "vertical" || (orientation === "auto" && wide);

  const measure = React.useCallback(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (el) {
      setBox({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
    } else {
      setBox(null);
    }
  }, []);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  React.useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure, selected, items.length, vertical]);

  React.useEffect(() => {
    if (prevSelected.current === selected) {
      if (loadingDelay <= 0) setLoading(false);
      return;
    }
    prevSelected.current = selected;
    if (loadingDelay <= 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const done = setTimeout(() => setLoading(false), loadingDelay);
    return () => clearTimeout(done);
  }, [selected, loadingDelay]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []
    );
    if (!buttons.length) return;
    e.preventDefault();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = current;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (current + 1) % buttons.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = current <= 0 ? buttons.length - 1 : current - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    buttons[next].click();
  };

  const step = (dir: 1 | -1) => {
    for (let i = index + dir; i >= 0 && i < items.length; i += dir) {
      if (!items[i].disabled) return select(items[i].id);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (!swipe || e.pointerType === "mouse") return;
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const active = items[index];

  return (
    <div
      data-slot="fancy-tabs"
      className={cn(
        "flex w-full max-w-2xl gap-4",
        pick(orientation, "flex-col sm:flex-row sm:gap-6", "flex-row gap-6", "flex-col"),
        className
      )}
      {...props}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={vertical ? "vertical" : "horizontal"}
        onKeyDown={onKeyDown}
        className={cn(
          "relative flex shrink-0 rounded-xl border border-border bg-muted/50 p-1.5 backdrop-blur-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          pick(orientation, "overflow-x-auto sm:w-56 sm:flex-col sm:overflow-visible", "w-56 flex-col", "overflow-x-auto")
        )}
      >
        {box && (
          <>
            {glow && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-0 left-0 rounded-lg bg-linear-to-r opacity-40 blur-md motion-reduce:transition-none",
                  gradient,
                  ready && "transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.77,0,0.175,1)]"
                )}
                style={{
                  width: box.width,
                  height: box.height,
                  transform: `translate3d(${box.x}px, ${box.y}px, 0)`,
                }}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-0 left-0 rounded-lg bg-linear-to-r shadow-md motion-reduce:transition-none",
                gradient,
                ready && "transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.77,0,0.175,1)]"
              )}
              style={{
                width: box.width,
                height: box.height,
                transform: `translate3d(${box.x}px, ${box.y}px, 0)`,
              }}
            />
          </>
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
              onClick={() => select(tab.id)}
              className={cn(
                "group relative z-10 flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-medium outline-none transition-[color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-colors motion-reduce:active:scale-100",
                "focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                pick(orientation, "flex-1 sm:flex-none sm:py-3.5", "py-3.5", "flex-1"),
                isActive ? "text-white" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
              )}
            >
              {tab.icon && (
                <span className="flex size-5 shrink-0 items-center justify-center text-xl leading-none [&_svg]:size-5">
                  {tab.icon}
                </span>
              )}
              <span className="flex min-w-0 flex-col">
                <span>{tab.name}</span>
                {tab.description && (
                  <span
                    className={cn(
                      "truncate text-xs font-normal transition-colors duration-200",
                      pick(orientation, "hidden sm:block", "block", "hidden"),
                      isActive ? "text-white/75" : "text-muted-foreground/80"
                    )}
                  >
                    {tab.description}
                  </span>
                )}
              </span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    "ml-auto rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums transition-colors duration-200",
                    isActive ? "bg-white/25 text-white" : "bg-foreground/10 text-muted-foreground"
                  )}
                >
                  {tab.badge}
                </span>
              )}
              {/* A small dot on the right. It lights up for the selected tab and hints on hover. */}
              {tab.badge === undefined && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "ml-auto size-2 rounded-full transition-[scale,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:transition-colors",
                    pick(orientation, "hidden sm:block", "block", "hidden"),
                    isActive ? "scale-100 bg-white" : "scale-75 bg-foreground/0 [@media(hover:hover)]:group-hover:bg-foreground/25"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        className="relative min-w-0 flex-1 touch-pan-y overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (touch.current = null)}
      >
        {loading && (
          <div role="status" className="absolute inset-0 z-20 flex items-center justify-center bg-card/80 backdrop-blur-sm">
            <svg className="size-8 animate-spin text-primary motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z" />
            </svg>
            <span className="sr-only">Loading</span>
          </div>
        )}
        {active && (
          <Panel
            key={active.id}
            direction={track.dir}
            vertical={vertical}
            role="tabpanel"
            id={`${baseId}-panel-${active.id}`}
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            className="overflow-y-auto p-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50"
            style={contentHeight ? { height: contentHeight } : undefined}
          >
            <p className="mb-4 flex items-center gap-2 text-lg font-semibold">
              {active.icon && <span aria-hidden="true">{active.icon}</span>}
              {active.name}
            </p>
            <div className="text-muted-foreground">{active.content}</div>
          </Panel>
        )}
      </div>
    </div>
  );
}

export { FancyTabs };
export default FancyTabs;
