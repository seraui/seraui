"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ImageCarouselItem {
  src: string;
  /** Small line above the name. */
  title: string;
  /** Large line, shown when the image is open. */
  subtitle: string;
  alt?: string;
}

export interface ImageCarouselProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  items: ImageCarouselItem[];
  initialIndex?: number;
  /** What opens an image. */
  activate?: "click" | "hover";
  onIndexChange?: (index: number) => void;
}

function Panel({
  item,
  active,
  index,
  total,
  onSelect,
  activate,
}: {
  item: ImageCarouselItem;
  active: boolean;
  index: number;
  total: number;
  onSelect: () => void;
  activate: "click" | "hover";
}) {
  const [failed, setFailed] = React.useState(false);
  return (
    <li
      className={cn(
        "relative min-h-0 min-w-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        active ? "grow-[7]" : "grow"
      )}
      style={{ flexBasis: 0 }}
    >
      <button
        type="button"
        aria-label={`${item.subtitle}, ${item.title}. ${index + 1} of ${total}`}
        aria-current={active}
        data-index={index}
        onClick={onSelect}
        onMouseEnter={activate === "hover" ? onSelect : undefined}
        className="group relative block size-full cursor-pointer overflow-hidden rounded-2xl bg-muted text-left shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {!failed && (
          <img
            src={item.src}
            alt=""
            draggable={false}
            loading="lazy"
            onError={() => setFailed(true)}
            className={cn(
              "absolute left-1/2 top-1/2 h-full w-auto min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 select-none object-cover transition-[filter,transform,translate,scale,rotate] duration-500 motion-reduce:transition-none",
              active ? "scale-105 grayscale-0" : "grayscale group-hover:grayscale-[0.4]"
            )}
          />
        )}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-500 motion-reduce:transition-none",
            active ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 p-5 text-white transition-[transform,translate,scale,rotate,opacity] duration-500 md:p-8 motion-reduce:transition-none",
            active ? "translate-y-0 opacity-100 delay-150" : "translate-y-6 opacity-0"
          )}
        >
          <p className="truncate text-xs font-light uppercase tracking-widest text-white/80 md:text-sm">{item.title}</p>
          <p className="truncate text-2xl font-bold tracking-tight md:text-4xl">{item.subtitle}</p>
        </div>
      </button>
    </li>
  );
}

function ImageCarousel({
  items,
  initialIndex,
  activate = "click",
  onIndexChange,
  className,
  onKeyDown,
  ...props
}: ImageCarouselProps) {
  const [rawActive, setActive] = React.useState(initialIndex ?? Math.floor(items.length / 2));
  const last = Math.max(items.length - 1, 0);
  const current = Math.min(Math.max(rawActive, 0), last);
  const listRef = React.useRef<HTMLUListElement>(null);

  const select = (i: number) => {
    setActive(i);
    onIndexChange?.(i);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    onKeyDown?.(e);
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowUp"
        ? Math.max(0, current - 1)
        : Math.min(last, current + 1);
    select(next);
    listRef.current?.querySelector<HTMLButtonElement>(`[data-index="${next}"]`)?.focus();
  };

  return (
    <ul
      ref={listRef}
      aria-label="Images"
      data-slot="image-carousel"
      onKeyDown={handleKeyDown}
      className={cn("flex h-[480px] w-full max-w-6xl flex-col gap-2 md:h-[560px] md:flex-row", className)}
      {...props}
    >
      {items.map((item, i) => (
        <Panel
          key={item.src + i}
          item={item}
          index={i}
          total={items.length}
          active={i === current}
          activate={activate}
          onSelect={() => select(i)}
        />
      ))}
    </ul>
  );
}

export { ImageCarousel };
export default ImageCarousel;
