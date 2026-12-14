"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// Items placed on a circle around a detail card. Selecting an item (click,
// arrows, autoplay) rotates the ring so it lands at the top. All motion is CSS
// transitions; sizing follows the container width.

export type OrbitCarouselItem = {
  id?: string;
  /** Main text, also the accessible name of the orbit button. */
  title: string;
  /** Secondary line, such as a role. */
  subtitle?: string;
  /** Longer text shown in the card. */
  description?: string;
  /** Small extra line, such as an email address. */
  meta?: string;
  /** Image URL for the avatar. Falls back to initials, or `icon`. */
  image?: string;
  /** Icon shown instead of the image or initials. Use `currentColor`. */
  icon?: React.ReactNode;
};

export type OrbitCarouselRenderContext = {
  item: OrbitCarouselItem;
  index: number;
  next: () => void;
  prev: () => void;
};

export type OrbitCarouselProps = Omit<
  React.ComponentProps<"section">,
  "children" | "onChange"
> & {
  items: OrbitCarouselItem[];
  /** Initially active item. Default 0. */
  defaultIndex?: number;
  /** Controlled active item. */
  index?: number;
  /** Called when the active item changes. */
  onIndexChange?: (index: number) => void;
  /** Rotate automatically. `true` is 4000ms, or pass milliseconds. Default false. */
  autoplay?: boolean | number;
  /** Replace the default card. Prev/next are provided for custom controls. */
  renderCard?: (ctx: OrbitCarouselRenderContext) => React.ReactNode;
  /** Show prev/next buttons in the default card. Default true. */
  showControls?: boolean;
  /** Accessible label for the carousel. Default "Orbit carousel". */
  label?: string;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

function Avatar({ item, className }: { item: OrbitCarouselItem; className?: string }) {
  const [failed, setFailed] = React.useState(false);
  const [prevImage, setPrevImage] = React.useState(item.image);
  if (prevImage !== item.image) {
    setPrevImage(item.image);
    setFailed(false);
  }
  return (
    <span
      className={cn(
        "bg-muted text-muted-foreground flex items-center justify-center overflow-hidden rounded-full font-semibold [&_svg]:size-1/2",
        className,
      )}
    >
      {item.icon ? (
        item.icon
      ) : item.image && !failed ? (
        <img
          src={item.image}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          className="size-full object-cover object-top"
        />
      ) : (
        <span className="text-[0.9em]">{initials(item.title)}</span>
      )}
    </span>
  );
}

const chevron = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
    <path d={d} />
  </svg>
);

const iconButton =
  "bg-secondary text-secondary-foreground hover:bg-accent focus-visible:ring-ring/50 inline-flex size-8 cursor-pointer items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-[3px]";

function OrbitCarousel({
  items,
  defaultIndex = 0,
  index: controlledIndex,
  onIndexChange,
  autoplay = false,
  renderCard,
  showControls = true,
  label = "Orbit carousel",
  className,
  ...props
}: OrbitCarouselProps) {
  const count = items.length;
  const step = count ? 360 / count : 0;
  const isControlled = controlledIndex !== undefined;
  // `turn` is unbounded so wrapping from last to first keeps rotating forward.
  const [turn, setTurn] = React.useState(controlledIndex ?? defaultIndex);
  const turnRef = React.useRef(turn);
  const [paused, setPaused] = React.useState(false);
  const mod = (n: number) => (count ? ((n % count) + count) % count : 0);
  const active = mod(isControlled ? controlledIndex : turn);

  // Follow the controlled index by the shortest path around the ring.
  React.useEffect(() => {
    if (controlledIndex === undefined || !count) return;
    const m = (n: number) => ((n % count) + count) % count;
    const delta = m(controlledIndex) - m(turnRef.current);
    if (delta === 0) return;
    const half = count / 2;
    turnRef.current += delta > half ? delta - count : delta < -half ? delta + count : delta;
    setTurn(turnRef.current);
  }, [controlledIndex, count]);

  const goBy = (delta: number) => {
    if (!count || !delta) return;
    const nextTurn = turnRef.current + delta;
    // Controlled: the parent decides, the effect above moves the ring.
    if (controlledIndex === undefined) {
      turnRef.current = nextTurn;
      setTurn(nextTurn);
    }
    onIndexChange?.(mod(nextTurn));
  };
  const next = () => goBy(1);
  const prev = () => goBy(-1);

  const goTo = (i: number) => {
    let delta = i - active;
    if (delta > count / 2) delta -= count;
    else if (delta < -count / 2) delta += count;
    goBy(delta);
  };

  const interval = autoplay === true ? 4000 : autoplay || 0;
  const nextRef = React.useRef(next);
  React.useEffect(() => {
    nextRef.current = next;
  });
  React.useEffect(() => {
    if (!interval || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => nextRef.current(), interval);
    return () => window.clearInterval(id);
  }, [interval, paused, count]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const item = items[active];
  if (!item) return null;

  return (
    <section
      data-slot="orbit-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn("@container relative mx-auto aspect-square w-full max-w-[520px]", className)}
      {...props}
    >
      <span
        aria-hidden
        className="border-border absolute top-1/2 left-1/2 size-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
      />

      <div
        aria-live={interval && !paused ? "off" : "polite"}
        data-slot="orbit-carousel-card"
        className="absolute top-1/2 left-1/2 z-10 w-[min(44cqw,15rem)] -translate-x-1/2 -translate-y-1/2"
      >
        <div key={active} className="animate-fade-in-up motion-reduce:animate-none">
        {renderCard ? (
          renderCard({ item, index: active, next, prev })
        ) : (
          <div className="bg-card text-card-foreground border-border relative mt-6 flex flex-col items-center gap-0.5 rounded-2xl border px-3 pt-10 pb-3 text-center shadow-xl">
            <Avatar
              item={item}
              className="border-background ring-primary/30 absolute -top-8 left-1/2 size-16 -translate-x-1/2 border-4 shadow-md ring-2"
            />
            <p className="max-w-full truncate text-base font-semibold">{item.title}</p>
            {item.subtitle && (
              <p className="text-primary max-w-full truncate text-sm font-medium">{item.subtitle}</p>
            )}
            {item.meta && (
              <p className="text-muted-foreground max-w-full truncate text-xs">{item.meta}</p>
            )}
            {item.description && (
              <p className="text-muted-foreground mt-1 line-clamp-2 text-xs">{item.description}</p>
            )}
            {showControls && count > 1 && (
              <div className="mt-2 flex items-center gap-2">
                <button type="button" aria-label="Previous" onClick={prev} className={iconButton}>
                  {chevron("m15 18-6-6 6-6")}
                </button>
                <span className="text-muted-foreground min-w-10 text-xs tabular-nums">
                  {active + 1} / {count}
                </span>
                <button type="button" aria-label="Next" onClick={next} className={iconButton}>
                  {chevron("m9 18 6-6-6-6")}
                </button>
              </div>
            )}
          </div>
        )}
        </div>
      </div>

      {items.map((it, i) => {
        const angle = i * step - turn * step;
        const isActive = i === active;
        return (
          <div
            key={it.id ?? it.title}
            className="absolute top-1/2 left-1/2 size-0 transition-transform duration-[600ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
            style={{ transform: `rotate(${angle}deg) translateY(-42cqw)` }}
          >
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-[600ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
              style={{ transform: `rotate(${-angle}deg)` }}
            >
              <button
                type="button"
                aria-label={it.title}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goTo(i)}
                className={cn(
                  "group focus-visible:ring-ring/50 block overflow-hidden size-[max(2.5rem,13cqw)] cursor-pointer rounded-full border-2 p-0.5 outline-none transition-colors duration-300 focus-visible:ring-[3px]",
                  isActive ? "border-primary" : "border-border bg-background",
                )}
              >
                <Avatar
                  item={it}
                  className="size-full text-[max(0.7rem,3.2cqw)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none"
                />
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export { OrbitCarousel };
export default OrbitCarousel;
