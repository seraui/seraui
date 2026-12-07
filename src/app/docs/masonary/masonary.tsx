"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MasonryGridProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  /** A key for each item. Defaults to the index. */
  getKey?: (item: T, index: number) => React.Key;
  /** Height divided by width of each item. Used to balance the columns. Default 1. */
  getRatio?: (item: T, index: number) => number;
  /** Smallest width of a column, in px. The number of columns follows from it. */
  columnWidth?: number;
  /** A fixed number of columns. Replaces `columnWidth`. */
  columns?: number;
  /** Most columns to ever show. */
  maxColumns?: number;
  /** Space between items, in px. */
  gap?: number;
}

export function MasonryGrid<T>({
  items,
  renderItem,
  getKey,
  getRatio,
  columnWidth = 240,
  columns,
  maxColumns = 6,
  gap = 16,
  className,
  ...props
}: MasonryGridProps<T>) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [auto, setAuto] = React.useState(3);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || columns) return;
    const update = () => {
      const w = el.clientWidth;
      setAuto(Math.max(1, Math.min(maxColumns, Math.floor((w + gap) / (columnWidth + gap)))));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [columns, columnWidth, gap, maxColumns]);

  const count = Math.max(1, columns ?? auto);

  // Put each item in the shortest column, so the columns end at about the same height.
  const cols = React.useMemo(() => {
    const out: { item: T; index: number }[][] = Array.from({ length: count }, () => []);
    const heights = new Array(count).fill(0);
    items.forEach((item, index) => {
      const ratio = getRatio?.(item, index) ?? 1;
      let shortest = 0;
      for (let c = 1; c < count; c++) if (heights[c] < heights[shortest] - 0.001) shortest = c;
      out[shortest].push({ item, index });
      heights[shortest] += ratio;
    });
    return out;
  }, [items, count, getRatio]);

  return (
    <div
      ref={ref}
      data-slot="masonry-grid"
      className={cn("flex w-full items-start", className)}
      style={{ gap }}
      {...props}
    >
      {cols.map((col, c) => (
        <div key={c} className="flex min-w-0 flex-1 flex-col" style={{ gap }}>
          {col.map(({ item, index }) => (
            <React.Fragment key={getKey?.(item, index) ?? index}>{renderItem(item, index)}</React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------------- A ready-made image tile ---------------- */

export interface MasonryTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Image address. Without it, a gradient made from the title is shown. */
  image?: string;
  /** Height divided by width. Needed for tiles without an image. */
  ratio?: number;
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
}

function hashHue(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

export function MasonryTile({
  title,
  image,
  ratio = 1,
  liked,
  defaultLiked = false,
  onLikedChange,
  className,
  ...props
}: MasonryTileProps) {
  const [inner, setInner] = React.useState(defaultLiked);
  const on = liked ?? inner;
  const [failed, setFailed] = React.useState(false);
  const hue = hashHue(title);

  return (
    <figure
      data-slot="masonry-tile"
      className={cn("group/tile relative m-0 overflow-hidden rounded-xl border bg-muted shadow-sm", className)}
      {...props}
    >
      {image && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ aspectRatio: `1 / ${ratio}` }}
          className="block h-auto w-full transform-gpu object-cover transition-transform duration-500 ease-out motion-safe:group-hover/tile:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full transform-gpu transition-transform duration-500 ease-out motion-safe:group-hover/tile:scale-105"
          style={{
            aspectRatio: `1 / ${ratio}`,
            background: `radial-gradient(circle at 25% 20%, hsl(${(hue + 120) % 360} 90% 70% / .8), transparent 55%), linear-gradient(145deg, hsl(${hue} 75% 55%), hsl(${(hue + 60) % 360} 75% 42%))`,
          }}
        />
      )}
      <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 motion-reduce:transition-none">
        <div className="flex justify-end">
          <button
            type="button"
            aria-pressed={on}
            aria-label={on ? `Unlike ${title}` : `Like ${title}`}
            onClick={() => {
              if (liked === undefined) setInner(!on);
              onLikedChange?.(!on);
            }}
            className="pointer-events-auto flex size-8 items-center justify-center rounded-lg bg-black/45 text-white outline-none transition-colors hover:text-pink-400 focus-visible:ring-[3px] focus-visible:ring-white/70"
          >
            <svg viewBox="0 0 24 24" className={cn("size-4", on && "text-pink-500")} fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        <p className="truncate text-sm font-semibold text-white">{title}</p>
      </figcaption>
      <span className="sr-only">{title}</span>
    </figure>
  );
}

export default MasonryGrid;
