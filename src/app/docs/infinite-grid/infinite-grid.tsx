"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InfiniteGridItem {
  src: string;
  title: string;
  id?: string | number;
}

export interface InfiniteGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: InfiniteGridItem[];
  cardWidth?: number;
  cardHeight?: number;
  /** Space between cards, in px. */
  gap?: number;
  /** Keep gliding after you let go. */
  momentum?: boolean;
  /** Text shown until the first drag. Pass `null` to hide it. */
  hint?: React.ReactNode;
  /** Called when a card is clicked (not dragged). */
  onSelect?: (item: InfiniteGridItem) => void;
  label?: string;
}

// Same cell, same picture: no randomness, so it also renders the same on the server.
const hash = (col: number, row: number) =>
  ((Math.imul(col, 374761393) ^ Math.imul(row, 668265263)) >>> 0) % 2147483647;

function pick(col: number, row: number, n: number) {
  const base = (c: number, r: number) => hash(c, r) % n;
  let idx = base(col, row);
  for (let i = 0; i < 3; i++) {
    if (idx === base(col - 1, row) || idx === base(col, row - 1)) idx = (idx + 1) % n;
  }
  return idx;
}

const DECAY = 0.004; // per ms
const STOP = 0.02; // px per ms

function InfiniteGrid({
  items,
  cardWidth = 256,
  cardHeight = 171,
  gap = 6,
  momentum = true,
  hint = "Drag to explore",
  onSelect,
  label = "Draggable image gallery",
  className,
  onPointerDown: userPointerDown,
  onPointerMove: userPointerMove,
  onPointerUp: userPointerUp,
  onPointerCancel: userPointerCancel,
  onKeyDown: userKeyDown,
  ...props
}: InfiniteGridProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [moved, setMoved] = React.useState(false);
  const [broken, setBroken] = React.useState<Record<string, boolean>>({});

  const pos = React.useRef({ x: 0, y: 0 });
  const vel = React.useRef({ x: 0, y: 0 });
  const drag = React.useRef<{ id: number; lx: number; ly: number; lt: number; dist: number } | null>(null);
  const raf = React.useRef(0);
  const last = React.useRef(0);
  const reduced = React.useRef(false);

  const sw = cardWidth + gap;
  const sh = cardHeight + gap;

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      reduced.current = e.matches;
    };
    mq.addEventListener("change", onMq);
    const el = rootRef.current;
    if (!el) return;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => {
      mq.removeEventListener("change", onMq);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const commit = () => setOffset({ x: pos.current.x, y: pos.current.y });

  // The loop only runs while the grid is gliding, never when it is idle.
  const glide = React.useCallback((t: number) => {
    const dt = last.current ? Math.min(t - last.current, 48) : 16;
    last.current = t;
    const decay = Math.exp(-DECAY * dt);
    pos.current.x += vel.current.x * dt;
    pos.current.y += vel.current.y * dt;
    vel.current.x *= decay;
    vel.current.y *= decay;
    commit();
    if (Math.hypot(vel.current.x, vel.current.y) > STOP) {
      raf.current = requestAnimationFrame(glide);
    } else {
      raf.current = 0;
      last.current = 0;
    }
  }, []);

  const startGlide = () => {
    if (!raf.current) {
      last.current = 0;
      raf.current = requestAnimationFrame(glide);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    userPointerDown?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    vel.current = { x: 0, y: 0 };
    drag.current = { id: e.pointerId, lx: e.clientX, ly: e.clientY, lt: performance.now(), dist: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    userPointerMove?.(e);
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const now = performance.now();
    const dx = e.clientX - d.lx;
    const dy = e.clientY - d.ly;
    const dt = Math.max(now - d.lt, 1);
    d.dist += Math.abs(dx) + Math.abs(dy);
    if (d.dist > 4 && !moved) setMoved(true);
    pos.current.x += dx;
    pos.current.y += dy;
    vel.current = {
      x: vel.current.x * 0.4 + (dx / dt) * 0.6,
      y: vel.current.y * 0.4 + (dy / dt) * 0.6,
    };
    d.lx = e.clientX;
    d.ly = e.clientY;
    d.lt = now;
    commit();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerup") userPointerUp?.(e);
    else userPointerCancel?.(e);
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    // Pointer capture sends the click to the grid, so find the card under the pointer here.
    if (d.dist <= 4 && onSelect && e.type === "pointerup") {
      const hit = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest<HTMLElement>("[data-item-index]");
      const i = hit ? Number(hit.dataset.itemIndex) : -1;
      if (i >= 0 && items[i]) onSelect(items[i]);
    }
    if (momentum && !reduced.current && performance.now() - d.lt < 80) startGlide();
    else vel.current = { x: 0, y: 0 };
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    userKeyDown?.(e);
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    // Keyboard users can't click a card, so Enter/Space picks the one nearest the centre.
    if ((e.key === "Enter" || e.key === " ") && onSelect && items.length) {
      e.preventDefault();
      const cx = size.w / 2;
      const cy = size.h / 2;
      const col = Math.floor((cx - pos.current.x) / sw);
      const row = Math.floor((cy - pos.current.y) / sh);
      onSelect(items[pick(col, row, items.length)]);
      return;
    }
    const k = DECAY * 1.0;
    const map: Record<string, [number, number]> = {
      ArrowLeft: [sw * k, 0],
      ArrowRight: [-sw * k, 0],
      ArrowUp: [0, sh * k],
      ArrowDown: [0, -sh * k],
    };
    const v = map[e.key];
    if (!v) return;
    e.preventDefault();
    setMoved(true);
    vel.current = { x: v[0], y: v[1] };
    if (reduced.current) {
      pos.current.x += v[0] / k;
      pos.current.y += v[1] / k;
      commit();
    } else {
      startGlide();
    }
  };

  // Which cells are on screen.
  const cells = React.useMemo(() => {
    if (!size.w || !items.length) return [];
    const c0 = Math.floor(-offset.x / sw) - 1;
    const c1 = Math.ceil((-offset.x + size.w) / sw) + 1;
    const r0 = Math.floor(-offset.y / sh) - 1;
    const r1 = Math.ceil((-offset.y + size.h) / sh) + 1;
    const out: { key: string; item: InfiniteGridItem; x: number; y: number; idx: number }[] = [];
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const idx = pick(c, r, items.length);
        out.push({ key: `${c}:${r}`, item: items[idx], idx, x: c * sw + offset.x, y: r * sh + offset.y });
      }
    }
    return out;
  }, [items, size, offset, sw, sh]);

  return (
    <div
      ref={rootRef}
      data-slot="infinite-grid"
      role="region"
      aria-roledescription="draggable gallery"
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      className={cn(
        "relative h-full min-h-72 w-full cursor-grab touch-none select-none overflow-hidden rounded-xl bg-muted outline-none active:cursor-grabbing focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      {cells.map(({ key, item, idx, x, y }) => {
        const clickable = !!onSelect;
        return (
          <div
            key={key}
            role={clickable ? "button" : undefined}
            tabIndex={clickable ? -1 : undefined}
            aria-label={item.title}
            data-item-index={idx}
            className={cn(
              "absolute left-0 top-0 overflow-hidden rounded-lg bg-card ring-1 ring-border",
              clickable && "cursor-pointer"
            )}
            style={{ width: cardWidth, height: cardHeight, transform: `translate3d(${x}px, ${y}px, 0)` }}
          >
            {broken[item.src] ? (
              <div className="flex size-full items-center justify-center p-2 text-center text-xs text-muted-foreground">
                {item.title}
              </div>
            ) : (
              <img
                src={item.src}
                alt=""
                draggable={false}
                loading="lazy"
                decoding="async"
                onError={() => setBroken((b) => ({ ...b, [item.src]: true }))}
                className="pointer-events-none size-full object-cover"
              />
            )}
          </div>
        );
      })}

      {hint !== null && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 motion-reduce:transition-none",
            moved ? "opacity-0" : "opacity-100"
          )}
        >
          <span className="rounded-full border bg-background/85 px-5 py-2 text-sm font-medium shadow-lg backdrop-blur">
            {hint}
          </span>
        </div>
      )}
    </div>
  );
}

export { InfiniteGrid };
export default InfiniteGrid;
