"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GradientTab {
  value: string;
  label: string;
  icon: React.ReactNode;
  /** Tailwind gradient classes, such as `from-pink-400 to-red-500`. */
  gradient: string;
  title?: string;
  description: React.ReactNode;
  disabled?: boolean;
}

export interface GradientTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tabs: GradientTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Move to the next tab on its own after this many milliseconds. It pauses on hover and focus. */
  autoPlay?: number;
}

function GradientTabs({
  tabs,
  value: valueProp,
  defaultValue,
  onValueChange,
  autoPlay,
  className,
  ...props
}: GradientTabsProps) {
  const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.value);
  const selected = valueProp !== undefined ? valueProp : inner;
  const listRef = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const [paused, setPaused] = React.useState(false);
  const [running, setRunning] = React.useState(false);

  const tabsRef = React.useRef(tabs);
  tabsRef.current = tabs;

  const select = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    },
    [valueProp, onValueChange]
  );

  const index = tabs.findIndex((t) => t.value === selected);
  const play = !!autoPlay && !paused && tabs.length > 1;

  React.useEffect(() => {
    if (!play) {
      setRunning(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The progress bar starts empty, then fills for the length of the interval.
    setRunning(false);
    const start = requestAnimationFrame(() => requestAnimationFrame(() => setRunning(true)));
    const timer = setTimeout(() => {
      const enabled = tabsRef.current.filter((t) => !t.disabled);
      const at = enabled.findIndex((t) => t.value === selected);
      if (enabled.length) select(enabled[(at + 1) % enabled.length].value);
    }, autoPlay);
    return () => {
      cancelAnimationFrame(start);
      clearTimeout(timer);
    };
  }, [play, autoPlay, selected, select]);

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
    if (e.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    buttons[next].click();
  };

  const active = tabs[index];

  return (
    <div
      data-slot="gradient-tabs"
      className={cn("w-full max-w-3xl", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      {...props}
    >
      <div className="mb-6 flex justify-center">
        <div
          ref={listRef}
          role="tablist"
          onKeyDown={onKeyDown}
          className="flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-border bg-muted/60 p-1 shadow-inner"
        >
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
                  "relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors duration-300",
                  "focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                  isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {/* Each tab has its own gradient, which fades in and grows slightly. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-full bg-linear-to-r shadow-lg transition-[opacity,transform,translate,scale,rotate] duration-300 motion-reduce:transition-none",
                    tab.gradient,
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  )}
                />
                <span className="relative flex size-4 items-center justify-center [&_svg]:size-4">{tab.icon}</span>
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {active && (
        <div
          key={active.value}
          role="tabpanel"
          id={`${id}-panel-${active.value}`}
          aria-labelledby={`${id}-tab-${active.value}`}
          tabIndex={0}
          className="relative animate-tab-panel-in rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:animate-none"
        >
          {/* A thin gradient border: the gradient shows through 1px around the card. */}
          <div className={cn("rounded-3xl bg-linear-to-br p-px", active.gradient)}>
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-8 text-card-foreground">
              <div
                aria-hidden="true"
                className={cn("absolute -left-12 -top-12 size-44 rounded-full bg-linear-to-br opacity-25 blur-3xl", active.gradient)}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -right-6 size-40 -rotate-12 opacity-[0.06] [&_svg]:size-full"
              >
                {active.icon}
              </div>

              <div className="relative flex items-start gap-5">
                <div
                  className={cn(
                    "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg [&_svg]:size-7",
                    active.gradient
                  )}
                >
                  {active.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-2xl font-bold tracking-tight">{active.title ?? active.label}</p>
                  <p className="text-base text-muted-foreground">{active.description}</p>
                </div>
              </div>

              {/* A step indicator. The current step stretches, and fills while auto play runs. */}
              <div aria-hidden="true" className="relative mt-8 flex items-center gap-1.5">
                {tabs.map((tab, i) => (
                  <span
                    key={tab.value}
                    className={cn(
                      "relative h-1.5 overflow-hidden rounded-full bg-foreground/10 transition-[width] duration-300 motion-reduce:transition-none",
                      i === index ? "w-10" : "w-1.5"
                    )}
                  >
                    {i === index && (
                      <span
                        className={cn("absolute inset-0 origin-left rounded-full bg-linear-to-r ease-linear", active.gradient)}
                        style={{
                          transform: autoPlay && !running ? "scaleX(0)" : "scaleX(1)",
                          transitionProperty: "transform",
                          transitionDuration: autoPlay && running ? `${autoPlay}ms` : "0ms",
                        }}
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { GradientTabs };
export default GradientTabs;
