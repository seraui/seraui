'use client';

import { useCallback, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/** Resting speed in px per ms: the wall wanders up and to the left. */
const DRIFT = { x: -0.014, y: -0.009 };
/** How fast the speed settles, per ms. */
const DECAY = 0.004;
const STILL = 0.002;

type Card = {
  el: HTMLElement;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The height at which this card's column repeats. */
  colH: number;
};

type InfiniteWallProps = {
  /** One array of cards per column. Mark each card's link with `data-wall-link`. */
  columns: React.ReactNode[][];
  label: string;
  gap?: number;
  className?: string;
  cardClassName?: string;
};

const wrap = (value: number, size: number, min: number) =>
  ((((value - min) % size) + size) % size) + min;

/**
 * The Infinite Grid interaction, for live content of any height. Each card is mounted once. When it
 * leaves one side it moves to the other, so the wall has no end in any direction.
 */
export const InfiniteWall = ({
  columns,
  label,
  gap = 16,
  className,
  cardClassName,
}: InfiniteWallProps) => {
  const root = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ ...DRIFT });
  const drag = useRef<{ id: number; x: number; y: number; t: number; dist: number } | null>(null);
  const wasDragged = useRef(false);
  const hovered = useRef(false);
  const visible = useRef(false);
  const reduced = useRef(false);
  const frame = useRef(0);
  const last = useRef(0);
  const cards = useRef<Card[]>([]);
  const planeW = useRef(1);

  const place = useCallback(() => {
    for (const card of cards.current) {
      const x = wrap(card.x + pos.current.x, planeW.current, -card.w);
      const y = wrap(card.y + pos.current.y, card.colH, -card.h);
      card.el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }, []);

  /** The link on the card nearest the middle of the wall. */
  const middleLink = () => {
    const el = root.current;
    if (!el) return null;
    let nearest = Infinity;
    let found: Card | undefined;
    for (const card of cards.current) {
      const x = wrap(card.x + pos.current.x, planeW.current, -card.w) + card.w / 2;
      const y = wrap(card.y + pos.current.y, card.colH, -card.h) + card.h / 2;
      const distance = Math.hypot(x - el.clientWidth / 2, y - el.clientHeight / 2);
      if (distance < nearest) {
        nearest = distance;
        found = card;
      }
    }
    return found?.el.querySelector<HTMLElement>('[data-wall-link]') ?? null;
  };

  /** For the keyboard: outline the middle card and tell screen readers its name. */
  const markMiddle = (on: boolean) => {
    root.current?.querySelector('[data-middle]')?.removeAttribute('data-middle');
    const link = on ? middleLink() : null;
    link?.setAttribute('data-middle', '');
    if (status.current) status.current.textContent = link?.getAttribute('aria-label') ?? '';
  };

  const tick = useCallback(
    (now: number) => {
      const dt = last.current ? Math.min(now - last.current, 48) : 16;
      last.current = now;
      // Ease towards the resting speed, or to a stop while someone is looking at a card.
      const rest = hovered.current || reduced.current ? { x: 0, y: 0 } : DRIFT;
      const keep = Math.exp(-DECAY * dt);
      vel.current.x = rest.x + (vel.current.x - rest.x) * keep;
      vel.current.y = rest.y + (vel.current.y - rest.y) * keep;
      pos.current.x += vel.current.x * dt;
      pos.current.y += vel.current.y * dt;
      place();

      const extra = Math.hypot(vel.current.x - rest.x, vel.current.y - rest.y);
      const idle = rest.x === 0 && extra < STILL;
      if (visible.current && !drag.current && !idle) frame.current = requestAnimationFrame(tick);
      else frame.current = last.current = 0;
    },
    [place]
  );

  const run = useCallback(() => {
    if (!frame.current && visible.current && !drag.current) {
      last.current = 0;
      frame.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  const stop = () => {
    cancelAnimationFrame(frame.current);
    frame.current = last.current = 0;
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const measure = () => {
      const els = [...el.querySelectorAll<HTMLElement>('[data-wall-card]')];
      const byColumn = new Map<number, HTMLElement[]>();
      for (const card of els) {
        const col = Number(card.dataset.col);
        byColumn.set(col, [...(byColumn.get(col) ?? []), card]);
      }
      const w = els[0]?.offsetWidth ?? 0;
      planeW.current = byColumn.size * (w + gap);
      cards.current = [...byColumn].flatMap(([col, list]) => {
        const heights = list.map((card) => card.offsetHeight);
        // Never shorter than the wall plus a card, or a card would vanish while still in view.
        const colH = Math.max(
          heights.reduce((sum, h) => sum + h + gap, 0),
          el.clientHeight + Math.max(...heights)
        );
        // Start each column at a different height, like staggered bricks.
        let y = -((col * 0.37) % 1) * heights[0];
        return list.map((card, row) => {
          const item = { el: card, x: col * (w + gap), y, w, h: heights[row], colH };
          y += heights[row] + gap;
          return item;
        });
      });
      place();
      // Cards have no height until their content is measured, so they fade in after that.
      el.toggleAttribute('data-ready', cards.current.some((card) => card.h > 40));
    };

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMedia = () => {
      reduced.current = media.matches;
      if (media.matches) vel.current = { x: 0, y: 0 };
      run();
    };
    onMedia();
    media.addEventListener('change', onMedia);

    const resize = new ResizeObserver(measure);
    resize.observe(el);
    el.querySelectorAll('[data-wall-card]').forEach((card) => resize.observe(card));
    const view = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (entry.isIntersecting) run();
    });
    view.observe(el);

    return () => {
      media.removeEventListener('change', onMedia);
      resize.disconnect();
      view.disconnect();
      stop();
    };
  }, [columns, gap, place, run]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    stop();
    vel.current = { x: 0, y: 0 };
    wasDragged.current = false;
    markMiddle(false);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dist: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const now = performance.now();
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    const dt = Math.max(now - d.t, 1);
    d.dist += Math.hypot(dx, dy);
    if (d.dist > 4 && !wasDragged.current) {
      wasDragged.current = true;
      // Only now: capturing on press would take the click away from the card's link.
      root.current?.setPointerCapture(e.pointerId);
      root.current?.setAttribute('data-dragging', '');
    }
    pos.current.x += dx;
    pos.current.y += dy;
    vel.current = {
      x: vel.current.x * 0.4 + (dx / dt) * 0.6,
      y: vel.current.y * 0.4 + (dy / dt) * 0.6,
    };
    Object.assign(d, { x: e.clientX, y: e.clientY, t: now });
    place();
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    root.current?.removeAttribute('data-dragging');
    // Held still before letting go, or less motion wanted: no throw.
    if (reduced.current || performance.now() - d.t > 80) vel.current = { x: 0, y: 0 };
    run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.target === root.current) {
      middleLink()?.click();
      return;
    }
    const step = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step) return;
    e.preventDefault();
    // Keyboard moves are instant.
    pos.current.x += step[0] * 240;
    pos.current.y += step[1] * 240;
    place();
    markMiddle(true);
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="draggable wall"
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hovered.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        hovered.current = false;
        run();
      }}
      onFocus={() => {
        if (!root.current?.matches(':focus-visible')) return;
        hovered.current = true;
        vel.current = { x: 0, y: 0 };
        markMiddle(true);
      }}
      onBlur={() => {
        hovered.current = false;
        markMiddle(false);
        run();
      }}
      onKeyDown={onKeyDown}
      onClickCapture={(e) => {
        if (!wasDragged.current) return;
        e.preventDefault();
        e.stopPropagation();
        wasDragged.current = false;
      }}
      className={cn(
        // pan-y: a vertical swipe on a phone still scrolls the page.
        'group/wall relative cursor-grab touch-pan-y select-none overflow-clip outline-none data-dragging:cursor-grabbing',
        className
      )}
    >
      <span ref={status} role="status" className="sr-only" />
      {columns.map((column, col) =>
        column.map((card, row) => (
          <div
            key={`${col}-${row}`}
            data-wall-card
            data-col={col}
            className={cn('absolute left-0 top-0 will-change-transform', cardClassName)}
          >
            {card}
          </div>
        ))
      )}
    </div>
  );
};
