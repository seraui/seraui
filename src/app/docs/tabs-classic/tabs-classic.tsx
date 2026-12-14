"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ClassicTabItem {
  id: string | number;
  name: string;
  /** An emoji or an icon, shown big on the card. */
  icon?: React.ReactNode;
  /** A small line under the name on the card. */
  description?: string;
  /** Tailwind gradient classes for this tab, such as `from-pink-500 to-rose-500`. */
  color?: string;
  content: React.ReactNode;
  /** Text of the button under the content. `false` hides it. Defaults to "Explore {name}". */
  cta?: string | false;
  /** Makes the button a link. */
  href?: string;
  onCtaClick?: () => void;
  disabled?: boolean;
}

export interface ClassicTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: ClassicTabItem[];
  value?: string | number;
  defaultValue?: string | number;
  onValueChange?: (id: string | number) => void;
  /** Smallest width of a card, in rem. Cards wrap to more rows below this. */
  minCardWidth?: number;
}

const PALETTE = [
  "from-pink-500 to-rose-500",
  "from-purple-500 to-indigo-500",
  "from-blue-500 to-cyan-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
];

function Panel({
  direction,
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { direction: 1 | -1 }) {
  // Rises in from below when you move forward, and from above when you go back.
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const timer = setTimeout(() => setShown(true), 20);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div
      {...props}
      data-shown={shown || undefined}
      className={cn(
        "group/panel transition-[opacity,transform,translate,scale,rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:duration-150",
        shown ? "translate-y-0 opacity-100" : cn(direction === 1 ? "translate-y-2" : "-translate-y-2", "opacity-0 motion-reduce:translate-y-0"),
        className
      )}
    >
      {children}
    </div>
  );
}

function ClassicTabs({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  minCardWidth = 7,
  className,
  ...props
}: ClassicTabsProps) {
  const [inner, setInner] = React.useState<string | number | undefined>(
    defaultValue ?? items.find((t) => !t.disabled)?.id
  );
  const selected = valueProp ?? inner;
  const index = items.findIndex((t) => t.id === selected);
  const listRef = React.useRef<HTMLDivElement>(null);
  const baseId = React.useId();
  const panelWrapRef = React.useRef<HTMLDivElement>(null);
  // Horizontal center of the selected card, so a notch on the content card can point at it.
  const [notchX, setNotchX] = React.useState<number | null>(null);

  const [track, setTrack] = React.useState<{ index: number; dir: 1 | -1 }>({ index, dir: 1 });
  if (track.index !== index) setTrack({ index, dir: index > track.index ? 1 : -1 });

  const select = (id: string | number) => {
    if (valueProp === undefined) setInner(id);
    onValueChange?.(id);
  };

  React.useLayoutEffect(() => {
    const list = listRef.current;
    const wrap = panelWrapRef.current;
    if (!list || !wrap) return;
    const measure = () => {
      const tab = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      if (!tab) return setNotchX(null);
      const t = tab.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      setNotchX(Math.round(t.left + t.width / 2 - w.left));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [index, items.length]);

  const colorOf = (i: number) => items[i].color ?? PALETTE[i % PALETTE.length];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []
    );
    if (!buttons.length) return;
    e.preventDefault();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = current;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % buttons.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    buttons[next].click();
  };

  const active = items[index];
  const activeColor = index >= 0 ? colorOf(index) : PALETTE[0];

  const ctaClass = cn(
    "inline-flex cursor-pointer items-center justify-center rounded-full bg-linear-to-r px-5 py-2 text-sm font-medium text-white shadow-sm outline-none transition-[transform,translate,scale,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
    activeColor
  );

  return (
    <div data-slot="classic-tabs" className={cn("w-full max-w-2xl", className)} {...props}>
      <div
        ref={listRef}
        role="tablist"
        onKeyDown={onKeyDown}
        className="mb-4 grid gap-4"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minCardWidth}rem, 1fr))` }}
      >
        {items.map((tab, i) => {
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
                "group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border p-4 outline-none transition-[transform,translate,scale,box-shadow,border-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                "[@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-xl active:translate-y-0 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-colors motion-reduce:duration-150 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                isActive
                  ? "border-transparent text-white shadow-lg"
                  : "border-border bg-card text-card-foreground shadow-sm hover:border-foreground/15"
              )}
            >
              {/* -inset-px: the layer covers the 1px border too, so no page color shows through it. */}
              <span className="pointer-events-none absolute -inset-px overflow-hidden rounded-[inherit]" aria-hidden="true">
                {/* The tab's own gradient. It fades and grows in when selected. */}
                <span
                  className={cn(
                    "absolute inset-0 bg-linear-to-br transition-[opacity,transform,translate,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:duration-150 motion-reduce:scale-100",
                    colorOf(i),
                    isActive ? "scale-100 opacity-100" : "scale-105 opacity-0 [@media(hover:hover)]:group-hover:opacity-15 motion-reduce:scale-100"
                  )}
                />
                {/* A soft shine that sweeps across on hover. */}
                <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 transition-[translate,opacity] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-[450%] [@media(hover:hover)]:group-hover:opacity-100 motion-reduce:hidden" />
              </span>
              {tab.icon && (
                <span
                  className={cn(
                    "relative flex size-10 items-center justify-center text-4xl leading-none transition-[transform,translate,scale,rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [&_svg]:size-9 motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:rotate-0 motion-reduce:translate-y-0",
                    isActive ? "scale-110 motion-reduce:scale-100" : "[@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:rotate-[10deg] [@media(hover:hover)]:group-hover:scale-110"
                  )}
                >
                  {tab.icon}
                </span>
              )}
              <span className="relative text-center text-sm font-medium tracking-wide">{tab.name}</span>
              {tab.description && (
                <span className={cn("relative text-center text-xs transition-colors duration-200", isActive ? "text-white/80" : "text-muted-foreground")}>
                  {tab.description}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {active && (
        <div ref={panelWrapRef} className="relative">
          {/* A notch on the content card that points up at the selected card. */}
          {notchX !== null && (
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -top-2.5 left-0 z-10 h-2.5 w-5 bg-linear-to-r transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] [clip-path:polygon(50%_0,0_100%,100%_100%)] motion-reduce:transition-none",
                activeColor
              )}
              style={{ transform: `translateX(calc(${notchX}px - 50%))` }}
            />
          )}
        <Panel
          key={active.id}
          direction={track.dir}
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className="relative overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {/* A bar of the tab's color across the top. */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[shown]/panel:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none",
              activeColor
            )}
          />
          {active.icon && (
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 -rotate-12 scale-90 text-2xl leading-none opacity-0 transition-[opacity,transform,scale,rotate] delay-[50ms] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[shown]/panel:rotate-0 group-data-[shown]/panel:scale-100 group-data-[shown]/panel:opacity-50 motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:opacity-50 motion-reduce:transition-none [&_svg]:size-6"
            >
              {active.icon}
            </span>
          )}
          <p className="mb-3 text-xl font-bold">{active.name}</p>
          <div className="text-muted-foreground">{active.content}</div>
          {active.cta !== false && (
            <div className="mt-6 translate-y-2 text-center opacity-0 transition-[opacity,transform,translate] delay-[75ms] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[shown]/panel:translate-y-0 group-data-[shown]/panel:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-opacity motion-reduce:duration-150 motion-reduce:delay-0">
              {active.href ? (
                <a href={active.href} className={ctaClass} onClick={active.onCtaClick}>
                  {active.cta ?? `Explore ${active.name}`}
                </a>
              ) : (
                <button type="button" className={ctaClass} onClick={active.onCtaClick}>
                  {active.cta ?? `Explore ${active.name}`}
                </button>
              )}
            </div>
          )}
        </Panel>
        </div>
      )}
    </div>
  );
}

export { ClassicTabs };
export default ClassicTabs;
