"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardCarouselItem {
  src: string;
  title: string;
  description?: string;
  href?: string;
  alt?: string;
}

export interface CardCarouselProps extends React.HTMLAttributes<HTMLElement> {
  items: CardCarouselItem[];
  /** Accessible name for the carousel. */
  label?: string;
  /** Classes for each card, such as its size. */
  cardClassName?: string;
}

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
    <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
  </svg>
);

function Card({ item, className }: { item: CardCarouselItem; className?: string }) {
  const [failed, setFailed] = React.useState(false);
  const body = (
    <>
      {!failed && (
        <img
          src={item.src}
          alt={item.alt ?? item.title}
          draggable={false}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full select-none object-cover transition-transform duration-700 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-6 text-white">
        <p className="text-2xl font-bold tracking-wide">{item.title}</p>
        {item.description && <p className="mt-1 text-sm text-white/80">{item.description}</p>}
      </div>
    </>
  );
  const base = cn(
    "group relative block h-96 w-72 shrink-0 snap-start overflow-hidden rounded-xl bg-muted shadow-lg outline-none transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-ring/50",
    className
  );
  return item.href ? (
    <a href={item.href} role="group" aria-roledescription="slide" className={base} draggable={false}>
      {body}
    </a>
  ) : (
    <div role="group" aria-roledescription="slide" className={base}>
      {body}
    </div>
  );
}

function CardCarousel({ items, label = "Cards", cardClassName, className, ...props }: CardCarouselProps) {
  const track = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [edges, setEdges] = React.useState({ start: true, end: false });

  const update = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  React.useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, items.length]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 300), behavior: reduced ? "auto" : "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") scrollBy(1);
    else if (e.key === "ArrowLeft") scrollBy(-1);
    else return;
    e.preventDefault();
  };

  // Touch scrolls natively. For a mouse, dragging moves the track.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const btn =
    "flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40";

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-slot="card-carousel"
      className={cn("w-full", className)}
      {...props}
    >
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          // A drag that ends on a card should not open its link.
          if (dragging) e.preventDefault();
        }}
        className={cn(
          "flex gap-6 overflow-x-auto scroll-smooth px-4 pb-6 pt-2 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden",
          "snap-x snap-mandatory",
          dragging ? "cursor-grabbing snap-none scroll-auto select-none" : "cursor-grab"
        )}
      >
        {items.map((item, i) => (
          <Card key={item.src + i} item={item} className={cardClassName} />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" aria-label="Scroll left" disabled={edges.start} className={btn} onClick={() => scrollBy(-1)}>
          <Arrow dir="left" />
        </button>
        <button type="button" aria-label="Scroll right" disabled={edges.end} className={btn} onClick={() => scrollBy(1)}>
          <Arrow dir="right" />
        </button>
      </div>
    </section>
  );
}

export { CardCarousel };
export default CardCarousel;
