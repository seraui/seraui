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

// Strong ease-out: fast start, long soft landing.
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
const STEP_Y = 22;
const STEP_SCALE = 0.05;

const RM_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM_QUERY).matches,
    () => false
  );
}

type Leaving = {
  abs: number;
  index: number;
  k: number;
  kind: "fly" | "fade";
  side: 1 | -1;
  /** Where the card was when it was let go, so it does not jump. */
  dx: number;
};

type CardProps = {
  item: ImageSwiperItem;
  index: number;
  k: number;
  shown: number;
  total: number;
  dx: number;
  dragging: boolean;
  leave?: Leaving;
  onGone?: (abs: number) => void;
  enter: "back" | "left" | null;
  broken: boolean;
  onBroken: () => void;
};

function SwiperCard({
  item,
  index,
  k,
  shown,
  total,
  dx,
  dragging,
  leave,
  onGone,
  enter,
  broken,
  onBroken,
}: CardProps) {
  // A card that enters or leaves starts in one state and moves to the next on the
  // following frame, so the browser has something to animate between.
  const reduce = usePrefersReducedMotion();
  const [ready, setReady] = React.useState(!enter && !leave);

  React.useEffect(() => {
    if (ready) return;
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, [ready]);

  React.useEffect(() => {
    if (!leave || !onGone) return;
    const t = window.setTimeout(() => onGone(leave.abs), reduce ? 60 : 620);
    return () => window.clearTimeout(t);
  }, [leave, onGone, reduce]);

  const top = k === 0 && !leave;
  const slot = `translate3d(0, ${k * STEP_Y}px, 0) scale(${1 - k * STEP_SCALE})`;

  let transform = slot;
  let opacity = 1;
  // The cards behind follow one after another, a few ms apart.
  const stagger = k * 40;
  let transition = `transform 600ms ${EASE} ${stagger}ms, opacity 350ms ease-out`;

  if (leave) {
    if (ready) {
      // Short trip, and it fades while it moves, so it never spills out of the frame.
      transform =
        leave.kind === "fly"
          ? `translate3d(${leave.side * 55}%, -6px, 0) rotate(${leave.side * 7}deg) scale(0.96)`
          : `translate3d(0, ${leave.k * STEP_Y + 10}px, 0) scale(${1 - leave.k * STEP_SCALE - 0.04})`;
      opacity = 0;
      transition =
        leave.kind === "fly"
          ? `transform 480ms ${EASE}, opacity 300ms cubic-bezier(0.4, 0, 1, 1)`
          : `transform 300ms ease-out, opacity 250ms ease-out`;
    } else {
      transform = `translate3d(${leave.dx}px, 0, 0) rotate(${leave.dx * 0.05}deg)`;
      transition = "none";
    }
  } else if (enter && !ready) {
    opacity = 0;
    transition = "none";
    transform =
      enter === "left"
        ? "translate3d(-55%, -6px, 0) rotate(-7deg) scale(0.96)"
        : `translate3d(0, ${k * STEP_Y + 16}px, 0) scale(${1 - k * STEP_SCALE - 0.04})`;
  } else if (top) {
    transform = `translate3d(${dx}px, 0, 0) rotate(${dx * 0.05}deg)`;
    opacity = 1 - Math.min(Math.abs(dx) / 400, 1) * 0.6;
    if (dragging) transition = "none";
  }

  // Inline styles beat the motion-reduce class, so honor the preference here.
  if (reduce) transition = "none";

  return (
    <figure
      aria-hidden={!top}
      aria-label={`${index + 1} of ${total}: ${item.title}`}
      className={cn(
        "absolute inset-0 m-0 overflow-hidden rounded-2xl border bg-muted shadow-lg will-change-transform motion-reduce:transition-none",
        top && "cursor-grab active:cursor-grabbing"
      )}
      style={{
        zIndex: leave ? shown + 1 : shown - k,
        opacity,
        transform,
        transition,
        pointerEvents: leave ? "none" : undefined,
      }}
    >
      {broken ? (
        <div className="flex size-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
          {item.title}
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.alt ?? item.title}
          draggable={false}
          loading={k < 2 ? "eager" : "lazy"}
          onError={onBroken}
          className="pointer-events-none size-full object-cover"
        />
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-4 text-white">
        <span className="block text-lg font-semibold leading-tight drop-shadow">
          {item.title}
        </span>
        {item.description && (
          <p className="mt-0.5 text-sm text-white/80">{item.description}</p>
        )}
      </figcaption>
    </figure>
  );
}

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
  // `pos` counts up and down without wrapping, so each card keeps one identity
  // (its key) while the stack moves. That is what lets the cards glide.
  const [pos, setPos] = React.useState(Math.max(0, Math.floor(defaultIndex) || 0));
  const [dx, setDx] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [leaving, setLeaving] = React.useState<Leaving[]>([]);
  const [lastMove, setLastMove] = React.useState<"next" | "prev">("next");
  const [broken, setBroken] = React.useState<Record<number, boolean>>({});
  const mounted = React.useRef(false);
  const reduce = usePrefersReducedMotion();

  const mod = React.useCallback((i: number) => ((i % n) + n) % n, [n]);
  const active = n ? mod(pos) : 0;
  const shown = Math.max(1, Math.min(visible, n));

  React.useEffect(() => {
    mounted.current = true;
  }, []);

  const emit = React.useCallback(
    (nextPos: number) => {
      const i = mod(nextPos);
      onChange?.(i, items[i]);
    },
    [mod, items, onChange]
  );

  const next = React.useCallback(
    (side: 1 | -1 = 1, fromDx = 0) => {
      if (n < 2) return;
      setLeaving((l) => [
        ...l,
        { abs: pos, index: mod(pos), k: 0, kind: "fly", side, dx: fromDx },
      ]);
      setLastMove("next");
      setDx(0);
      setPos(pos + 1);
      emit(pos + 1);
    },
    [n, pos, mod, emit]
  );

  const prev = React.useCallback(() => {
    if (n < 2) return;
    // The card at the back of the stack fades out while the earlier card flies back in.
    const abs = pos + shown - 1;
    setLeaving((l) => [...l, { abs, index: mod(abs), k: shown - 1, kind: "fade", side: 1, dx: 0 }]);
    setLastMove("prev");
    setDx(0);
    setPos(pos - 1);
    emit(pos - 1);
  }, [n, pos, shown, mod, emit]);

  const removeLeaving = React.useCallback(
    (abs: number) => setLeaving((l) => l.filter((x) => x.abs !== abs)),
    []
  );

  // Auto-play, off for reduced motion.
  React.useEffect(() => {
    if (!autoPlay || paused || dragging || n < 2) return;
    if (reduce) return;
    const ms = typeof autoPlay === "number" ? autoPlay : 4000;
    const t = window.setTimeout(() => next(1), ms);
    return () => window.clearTimeout(t);
  }, [autoPlay, paused, dragging, n, next, pos, reduce]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (n < 2) return;
    start.current = { x: e.clientX, id: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || e.pointerId !== start.current.id) return;
    setDx(e.clientX - start.current.x);
  };
  const endDrag = (e: React.PointerEvent) => {
    if (!dragging || e.pointerId !== start.current.id) return;
    const w = rootRef.current?.clientWidth ?? 280;
    setDragging(false);
    if (Math.abs(dx) > w / 4) next(dx < 0 ? -1 : 1, dx);
    else setDx(0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  if (!n) return null;

  const cards = Array.from({ length: shown }, (_, k) => {
    const abs = pos + k;
    return { k, abs, index: mod(abs), item: items[mod(abs)] };
  });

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
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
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
        {leaving.map((l) => (
          <SwiperCard
            key={`leaving-${l.abs}`}
            item={items[l.index]}
            index={l.index}
            k={l.k}
            shown={shown}
            total={n}
            dx={0}
            dragging={false}
            leave={l}
            onGone={removeLeaving}
            enter={null}
            broken={!!broken[l.index]}
            onBroken={() => setBroken((b) => ({ ...b, [l.index]: true }))}
          />
        ))}
        {[...cards].reverse().map(({ k, abs, index, item }) => (
          <SwiperCard
            key={abs}
            item={item}
            index={index}
            k={k}
            shown={shown}
            total={n}
            dx={k === 0 ? dx : 0}
            dragging={dragging}
            enter={
              !mounted.current
                ? null
                : lastMove === "prev" && k === 0
                  ? "left"
                  : k === shown - 1
                    ? "back"
                    : null
            }
            broken={!!broken[index]}
            onBroken={() => setBroken((b) => ({ ...b, [index]: true }))}
          />
        ))}
      </div>

      {controls && n > 1 && (
        <div className="mt-12 flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Previous image"
            onClick={prev}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background text-foreground shadow-xs transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <span className="text-sm tabular-nums text-muted-foreground" aria-live={autoPlay ? "off" : "polite"}>
            {active + 1} / {n}
          </span>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => next(1)}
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
