"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CarouselItem {
  src: string;
  title: string;
  alt?: string;
}

export interface CarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: CarouselItem[];
  /** Milliseconds between slides. 0 turns auto play off. */
  autoPlay?: number;
  initialIndex?: number;
  /** Accessible name for the carousel. */
  label?: string;
  onIndexChange?: (index: number) => void;
}

const SWIPE = 50;

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
    <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
  </svg>
);

function Slide({ item }: { item: CarouselItem }) {
  const [failed, setFailed] = React.useState(false);
  return (
    <>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.src}
          alt={item.alt ?? item.title}
          draggable={false}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full select-none object-cover"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4">
        <p className="text-lg font-semibold text-white">{item.title}</p>
      </div>
    </>
  );
}

function Carousel({
  items,
  autoPlay = 3000,
  initialIndex,
  label = "Carousel",
  onIndexChange,
  className,
  ...props
}: CarouselProps) {
  const count = items.length;
  const [index, setIndex] = React.useState(initialIndex ?? Math.floor(count / 2));
  const [playing, setPlaying] = React.useState(autoPlay > 0);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const drag = React.useRef<{ x: number; moved: boolean } | null>(null);

  React.useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = React.useCallback(
    (next: number) => {
      const safe = ((next % count) + count) % count;
      setIndex(safe);
      onIndexChange?.(safe);
    },
    [count, onIndexChange]
  );

  const running = autoPlay > 0 && playing && !hovered && !focused && !reduced && count > 1;
  React.useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go(index + 1), autoPlay);
    return () => clearTimeout(timer);
  }, [running, index, autoPlay, go]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "ArrowRight") go(index + 1);
    else return;
    e.preventDefault();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > SWIPE) go(index + (dx < 0 ? 1 : -1));
  };

  const btn =
    "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-muted/60 text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50";

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-slot="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
      className={cn(
        "w-full max-w-5xl rounded-3xl border border-border bg-card p-4 text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:p-6",
        className
      )}
      {...props}
    >
      <div
        className="relative flex h-72 w-full touch-pan-y items-center justify-center overflow-hidden md:h-[400px]"
        aria-live={running ? "off" : "polite"}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {items.map((item, i) => {
          let offset = i - index;
          if (offset > count / 2) offset -= count;
          else if (offset < -count / 2) offset += count;
          const visible = Math.abs(offset) <= 1;
          const current = offset === 0;
          return (
            <div
              key={item.src + i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!current}
              onClick={() => !current && visible && go(i)}
              className={cn(
                "absolute h-[92%] w-1/2 overflow-hidden rounded-3xl bg-muted shadow-2xl md:w-1/3",
                !reduced && "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                visible ? "opacity-100" : "pointer-events-none opacity-0",
                !current && visible && "cursor-pointer"
              )}
              style={{
                transform: `translateX(${offset * 52}%) scale(${current ? 1 : 0.8})`,
                zIndex: count - Math.abs(offset),
              }}
            >
              <Slide item={item} />
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" aria-label="Previous slide" className={btn} onClick={() => go(index - 1)}>
          <Chevron dir="left" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.src + i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={cn(
                "h-2 cursor-pointer rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring/50",
                i === index ? "w-6 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
              )}
            />
          ))}
        </div>

        <button type="button" aria-label="Next slide" className={btn} onClick={() => go(index + 1)}>
          <Chevron dir="right" />
        </button>

        {autoPlay > 0 && (
          <button
            type="button"
            aria-label={playing ? "Pause auto play" : "Start auto play"}
            aria-pressed={!playing}
            className={cn(btn, "ml-2")}
            onClick={() => setPlaying((p) => !p)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
              {playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}

export { Carousel };
export default Carousel;
