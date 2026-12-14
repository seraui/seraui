"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ThreeDCarouselItem {
  src: string;
  alt?: string;
  /** Shown at the bottom of the card. */
  title?: string;
}

export interface ThreeDCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Images. Strings are used as `src`. */
  items?: (ThreeDCarouselItem | string)[];
  /** Distance from the center to each card, in pixels. */
  radius?: number;
  cardWidth?: number;
  cardHeight?: number;
  /** Spin by itself when nobody is touching it. */
  autoRotate?: boolean;
  /** Degrees per second of the idle spin. */
  speed?: number;
  /** Show previous and next buttons. */
  showControls?: boolean;
  /** Accessible name for the carousel. */
  label?: string;
}

const DEFAULT_ITEMS: ThreeDCarouselItem[] = [
  "https://i.pinimg.com/736x/9f/09/45/9f0945103fc6158cb16e1828a2665b5c.jpg",
  "https://i.pinimg.com/1200x/6e/4c/39/6e4c394783c731f261f295e7ffd1deed.jpg",
  "https://i.pinimg.com/1200x/1e/0c/1c/1e0c1c9c868bf07b4c27a275fb3087af.jpg",
  "https://i.pinimg.com/736x/30/91/09/3091098a15810ddbbd58d5e007bc7207.jpg",
  "https://i.pinimg.com/736x/07/cf/4a/07cf4a3a6f4144b4c7ac8e2ec5978dc1.jpg",
  "https://i.pinimg.com/736x/5d/bf/f2/5dbff2b4c0fdcb9815e989f0db386f95.jpg",
].map((src, i) => ({ src, alt: `Image ${i + 1}` }));

const TILT = 10; // degrees of tilt at the top and bottom edge
const DRAG = 0.4; // degrees of rotation per pixel dragged
const FRICTION = 0.95;
const IDLE_MS = 2000;

function Card({ item, width, height, angle, radius }: { item: ThreeDCarouselItem; width: number; height: number; angle: number; radius: number }) {
  const [failed, setFailed] = React.useState(false);
  return (
    <figure
      className="absolute m-0"
      style={{
        width,
        height,
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="relative size-full overflow-hidden rounded-2xl border border-border bg-muted shadow-lg transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
        style={{ backfaceVisibility: "hidden" }}
      >
        {!failed && (
          <img
            src={item.src}
            alt={item.alt ?? item.title ?? ""}
            width={width}
            height={height}
            draggable={false}
            loading="lazy"
            onError={() => setFailed(true)}
            className="size-full select-none object-cover"
          />
        )}
        {item.title && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 text-sm font-medium text-white">
            {item.title}
          </figcaption>
        )}
      </div>
    </figure>
  );
}

function ThreeDCarousel({
  items = DEFAULT_ITEMS,
  radius = 240,
  cardWidth = 180,
  cardHeight = 240,
  autoRotate = true,
  speed = 5,
  showControls = false,
  label = "3D carousel",
  className,
  style,
  onKeyDown: onKeyDownProp,
  onPointerDown: onPointerDownProp,
  onPointerMove: onPointerMoveProp,
  onPointerUp: onPointerUpProp,
  onPointerCancel: onPointerCancelProp,
  onPointerLeave: onPointerLeaveProp,
  onPointerEnter: onPointerEnterProp,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  ...props
}: ThreeDCarouselProps) {
  const list = React.useMemo(() => items.map((i) => (typeof i === "string" ? { src: i } : i)), [items]);
  const step = 360 / Math.max(list.length, 1);

  const rootRef = React.useRef<HTMLElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const scaleRef = React.useRef<HTMLDivElement>(null);

  const rotation = React.useRef(0);
  const target = React.useRef<number | null>(null);
  const velocity = React.useRef(0);
  const tilt = React.useRef(0);
  const tiltTarget = React.useRef(0);
  const drag = React.useRef<{ x: number; rotation: number; moved: boolean } | null>(null);
  const lastTouch = React.useRef(0);
  const visible = React.useRef(true);
  const paused = React.useRef(false);
  const reducedRef = React.useRef(false);
  const lastWritten = React.useRef("");

  const stage = Math.max(cardWidth * 1.5, radius * 2.2);
  const stageH = Math.max(cardHeight * 1.8, radius * 1.5);

  // Shrink the whole wheel when the container is narrower than it.
  React.useEffect(() => {
    const el = rootRef.current;
    const scaler = scaleRef.current;
    if (!el || !scaler) return;
    const fit = () => {
      const s = Math.min(1, el.clientWidth / stage);
      scaler.style.transform = `scale(${s})`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [stage]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mq.matches;
    const onMq = (e: MediaQueryListEvent) => (reducedRef.current = e.matches);
    mq.addEventListener("change", onMq);
    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (visible.current) {
        const reduced = reducedRef.current;
        if (target.current !== null) {
          // Moving to a chosen card.
          const diff = target.current - rotation.current;
          if (reduced || Math.abs(diff) < 0.05) {
            rotation.current = target.current;
            target.current = null;
          } else {
            rotation.current += diff * Math.min(1, dt * 8);
          }
        } else if (!drag.current) {
          if (Math.abs(velocity.current) > 0.01) {
            // Velocity is degrees per 60fps frame; scale by dt so it is frame-rate independent.
            rotation.current += velocity.current * dt * 60;
            velocity.current *= Math.pow(FRICTION, dt * 60);
          } else if (autoRotate && !reduced && !paused.current && performance.now() - lastTouch.current > IDLE_MS) {
            rotation.current += speed * dt;
          }
        }
        if (!reduced) tilt.current += (tiltTarget.current - tilt.current) * 0.1;
        if (wheelRef.current) {
          const t = `rotateX(${tilt.current}deg) rotateY(${rotation.current}deg)`;
          if (t !== lastWritten.current) {
            lastWritten.current = t;
            wheelRef.current.style.transform = t;
          }
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", onMq);
    };
  }, [autoRotate, speed]);

  const turn = (dir: 1 | -1) => {
    lastTouch.current = performance.now();
    velocity.current = 0;
    const base = target.current ?? rotation.current;
    // Snap to the next card, so each press lands one card over.
    target.current = (Math.round(base / step) + dir) * step;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    onPointerDownProp?.(e);
    lastTouch.current = performance.now();
    target.current = null;
    velocity.current = 0;
    drag.current = { x: e.clientX, rotation: rotation.current, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    onPointerMoveProp?.(e);
    lastTouch.current = performance.now();
    const d = drag.current;
    if (d) {
      const next = d.rotation + (e.clientX - d.x) * DRAG;
      velocity.current = next - rotation.current;
      rotation.current = next;
      d.moved = true;
    } else if (e.pointerType === "mouse" && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      tiltTarget.current = -((e.clientY - rect.top) / rect.height - 0.5) * 2 * TILT;
    }
  };
  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    onPointerUpProp?.(e);
    drag.current = null;
    lastTouch.current = performance.now();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    onKeyDownProp?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "ArrowLeft") turn(1);
    else if (e.key === "ArrowRight") turn(-1);
    else return;
    e.preventDefault();
  };

  const btn =
    "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-sm outline-none backdrop-blur transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50";

  return (
    <section
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-slot="3d-carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={(e) => {
        onPointerCancelProp?.(e);
        onPointerUp(e);
      }}
      onPointerEnter={(e) => {
        onPointerEnterProp?.(e);
        if (e.pointerType === "mouse") paused.current = true;
      }}
      onPointerLeave={(e) => {
        onPointerLeaveProp?.(e);
        tiltTarget.current = 0;
        paused.current = false;
      }}
      onFocus={(e) => {
        onFocusProp?.(e);
        if (e.target.matches(":focus-visible")) paused.current = true;
      }}
      onBlur={(e) => {
        onBlurProp?.(e);
        if (!e.currentTarget.contains(e.relatedTarget)) paused.current = false;
      }}
      className={cn(
        "relative flex w-full cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:cursor-grabbing",
        className
      )}
      style={{ height: stageH, ...style }}
      {...props}
    >
      <div ref={scaleRef} className="shrink-0" style={{ width: stage, height: stageH }}>
        <div className="relative size-full" style={{ perspective: 1500 }}>
          <div
            ref={wheelRef}
            className="absolute"
            style={{
              width: cardWidth,
              height: cardHeight,
              left: "50%",
              top: "50%",
              marginLeft: -cardWidth / 2,
              marginTop: -cardHeight / 2,
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {list.map((item, i) => (
              <Card key={item.src + i} item={item} width={cardWidth} height={cardHeight} radius={radius} angle={i * step} />
            ))}
          </div>
        </div>
      </div>

      {showControls && (
        <>
          <button type="button" aria-label="Previous image" className={cn(btn, "absolute left-3 top-1/2 -translate-y-1/2")} onPointerDown={(e) => e.stopPropagation()} onClick={() => turn(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" aria-label="Next image" className={cn(btn, "absolute right-3 top-1/2 -translate-y-1/2")} onPointerDown={(e) => e.stopPropagation()} onClick={() => turn(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </>
      )}
    </section>
  );
}

export { ThreeDCarousel };
export default ThreeDCarousel;
