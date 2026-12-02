"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ImageSwiperItem {
  src: string;
  title: string;
  description?: string;
  /** Alt text. Defaults to the title. */
  alt?: string;
  id?: string | number;
}

export interface ImageSwiperProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: ImageSwiperItem[];
  /** Width / height of every card. */
  aspectRatio?: string;
  /** How many cards peek out behind the top one. */
  visible?: number;
  /** Show previous / next buttons and a counter. */
  controls?: boolean;
  /** Auto-advance every N ms (true = 4000). Pauses on hover, focus and drag. */
  autoPlay?: boolean | number;
  /** Index of the card that starts on top. */
  defaultIndex?: number;
  onChange?: (index: number, item: ImageSwiperItem) => void;
  label?: string;
}

type Phase = "idle" | "drag" | "out" | "reset";

function ImageSwiper({
  items,
  aspectRatio = "3 / 4",
  visible = 4,
  controls = true,
  autoPlay = false,
  defaultIndex = 0,
  onChange,
  label = "Image swiper",
  className,
  ...props
}: ImageSwiperProps) {
  const n = items.length;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const start = React.useRef({ x: 0, id: -1 });
  const [active, setActive] = React.useState(
    n ? ((defaultIndex % n) + n) % n : 0
  );
  const [dx, setDx] = React.useState(0);
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [paused, setPaused] = React.useState(false);
  const [broken, setBroken] = React.useState<Record<number, boolean>>({});
  const timers = React.useRef<number[]>([]);

  const go = React.useCallback(
    (to: number) => {
      if (!n) return;
      const next = ((to % n) + n) % n;
      setActive(next);
      onChange?.(next, items[next]);
    },
    [n, items, onChange]
  );

  const flingOut = React.useCallback(
    (dir: number) => {
      if (phase === "out" || n < 2) return;
      const w = rootRef.current?.clientWidth ?? 280;
      setPhase("out");
      setDx(dir * w * 1.3);
      const t = window.setTimeout(() => {
        go(active + 1);
        setPhase("reset");
        setDx(0);
        const t2 = window.setTimeout(() => setPhase("idle"), 40);
        timers.current.push(t2);
      }, 300);
      timers.current.push(t);
    },
    [phase, n, go, active]
  );

  // Previous: the earlier card flies back in from the left.
  const flingIn = React.useCallback(() => {
    if (phase === "out" || n < 2) return;
    const w = rootRef.current?.clientWidth ?? 280;
    go(active - 1);
    setPhase("reset");
    setDx(-w * 1.3);
    const t = window.setTimeout(() => {
      setPhase("idle");
      setDx(0);
    }, 40);
    timers.current.push(t);
  }, [phase, n, go, active]);

  React.useEffect(
    () => () => timers.current.forEach((t) => window.clearTimeout(t)),
    []
  );

  // Auto-play, off for reduced motion.
  React.useEffect(() => {
    if (!autoPlay || paused || phase !== "idle" || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ms = typeof autoPlay === "number" ? autoPlay : 4000;
    const t = window.setTimeout(() => flingOut(1), ms);
    return () => window.clearTimeout(t);
  }, [autoPlay, paused, phase, n, flingOut, active]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase === "out" || n < 2) return;
    start.current = { x: e.clientX, id: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
    setPhase("drag");
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (phase !== "drag" || e.pointerId !== start.current.id) return;
    setDx(e.clientX - start.current.x);
  };
  const endDrag = (e: React.PointerEvent) => {
    if (phase !== "drag" || e.pointerId !== start.current.id) return;
    const w = rootRef.current?.clientWidth ?? 280;
    if (Math.abs(dx) > w / 4) flingOut(Math.sign(dx));
    else {
      setPhase("idle");
      setDx(0);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      flingOut(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      flingIn();
    }
  };

  const shown = Math.min(visible, n);
  const cards = Array.from({ length: shown }, (_, k) => {
    const index = (active + k) % n;
    return { k, index, item: items[index] };
  });

  if (!n) return null;

  return (
    <div
      ref={rootRef}
      data-slot="image-swiper"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "relative mx-auto w-64 select-none rounded-2xl pb-10 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-72",
        className
      )}
      {...props}
    >
      <div
        className="relative w-full touch-pan-y"
        style={{ aspectRatio }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {[...cards].reverse().map(({ k, index, item }) => {
          const top = k === 0;
          const x = top ? dx : 0;
          const drag = top && phase === "drag";
          const instant = drag || phase === "reset";
          const fade = top ? 1 - Math.min(Math.abs(dx) / 400, 1) * 0.9 : 1;
          return (
            <figure
              key={item.id ?? index}
              aria-hidden={!top}
              aria-label={`${index + 1} of ${n}: ${item.title}`}
              className={cn(
                "absolute inset-0 m-0 overflow-hidden rounded-2xl border bg-muted shadow-lg will-change-transform",
                top && "cursor-grab active:cursor-grabbing"
              )}
              style={{
                zIndex: shown - k,
                opacity: fade,
                transform: `translate3d(${x}px, ${k * 22}px, 0) scale(${
                  1 - k * 0.05
                }) rotate(${top ? x * 0.06 : 0}deg)`,
                transition: instant
                  ? "none"
                  : "transform 300ms ease, opacity 300ms ease",
              }}
            >
              {broken[index] ? (
                <div className="flex size-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
                  {item.title}
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.alt ?? item.title}
                  draggable={false}
                  loading={k < 2 ? "eager" : "lazy"}
                  onError={() => setBroken((b) => ({ ...b, [index]: true }))}
                  className="pointer-events-none size-full object-cover"
                />
              )}
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-4 text-white">
                <span className="block text-lg font-semibold leading-tight drop-shadow">
                  {item.title}
                </span>
                {item.description && (
                  <p className="mt-0.5 text-sm text-white/80">
                    {item.description}
                  </p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {controls && n > 1 && (
        <div className="mt-12 flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Previous image"
            onClick={flingIn}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background text-foreground shadow-xs transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <span className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
            {active + 1} / {n}
          </span>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => flingOut(1)}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background text-foreground shadow-xs transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}

export { ImageSwiper };
export default ImageSwiper;
