"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ------------------------------- Testimonial ------------------------------- */

/** The section. It measures its own width, so the parts adapt in a narrow column too. */
export const Testimonial = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => (
    <section ref={ref} data-slot="testimonial" className={cn("@container/testimonial w-full bg-background text-foreground", className)} {...props}>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 @2xl/testimonial:px-6 @2xl/testimonial:py-16">{children}</div>
    </section>
  )
);
Testimonial.displayName = "Testimonial";

export interface TestimonialHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The element for the title. Use `div` when the page already has the headings it needs. */
  as?: "h1" | "h2" | "h3" | "div";
}

export function TestimonialHeader({ title, description, as: Tag = "h2", className, children, ...props }: TestimonialHeaderProps) {
  return (
    <div data-slot="testimonial-header" className={cn("mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 text-center", className)} {...props}>
      <Tag className="text-balance text-3xl font-bold tracking-tight @2xl/testimonial:text-4xl" {...(Tag === "div" ? { role: "heading", "aria-level": 2 } : {})}>
        {title}
      </Tag>
      {description && <p className="text-pretty text-base text-muted-foreground @2xl/testimonial:text-lg">{description}</p>}
      {children}
    </div>
  );
}

/* ------------------------------ TestimonialGrid ----------------------------- */

const gridVariants = cva("", {
  variants: {
    variant: {
      /** Equal rows. */
      grid: "grid items-stretch gap-4 @4xl/testimonial:gap-6",
      /** Columns that keep each card's own height, so short and long quotes fit together. */
      masonry: "gap-4 @4xl/testimonial:gap-6 [&>*]:mb-4 [&>*]:break-inside-avoid @4xl/testimonial:[&>*]:mb-6",
    },
    columns: {
      2: "",
      3: "",
    },
  },
  compoundVariants: [
    { variant: "grid", columns: 2, className: "@xl/testimonial:grid-cols-2" },
    { variant: "grid", columns: 3, className: "@xl/testimonial:grid-cols-2 @4xl/testimonial:grid-cols-3" },
    { variant: "masonry", columns: 2, className: "@xl/testimonial:columns-2" },
    { variant: "masonry", columns: 3, className: "@xl/testimonial:columns-2 @4xl/testimonial:columns-3" },
  ],
  defaultVariants: { variant: "grid", columns: 3 },
});

export interface TestimonialGridProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof gridVariants> {}

/** Lays the cards out by the width of the section: one column when narrow, then two, then three. */
export function TestimonialGrid({ variant, columns, className, ...props }: TestimonialGridProps) {
  return <div data-slot="testimonial-grid" className={cn(gridVariants({ variant, columns }), className)} {...props} />;
}

/* ------------------------------ TestimonialCard ----------------------------- */

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLElement> {
  /** `inverted` swaps the colours: a dark card in light mode and a light card in dark mode. */
  tone?: "default" | "inverted";
}

/** One review. It is a `figure`, with the quote and the author inside. */
export const TestimonialCard = React.forwardRef<HTMLElement, TestimonialCardProps>(({ tone = "default", className, ...props }, ref) => (
  <figure
    ref={ref}
    data-slot="testimonial-card"
    className={cn(
      "m-0 flex h-full flex-col gap-5 rounded-2xl border bg-card p-5 text-card-foreground @4xl/testimonial:p-6",
      "transition-shadow duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:shadow-lg motion-reduce:transition-none",
      tone === "inverted" &&
        "border-(--inv-bg) bg-(--inv-bg) text-(--inv-fg) [--inv-bg:#0a0a0a] [--inv-fg:#ffffff] dark:[--inv-bg:#ffffff] dark:[--inv-fg:#0a0a0a] [--muted-foreground:color-mix(in_oklab,var(--inv-fg)_68%,transparent)]",
      className
    )}
    {...props}
  />
));
TestimonialCard.displayName = "TestimonialCard";

export interface TestimonialQuoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  /** Make the text bigger, for a single featured quote. */
  large?: boolean;
}

export function TestimonialQuote({ large = false, className, children, ...props }: TestimonialQuoteProps) {
  return (
    <blockquote data-slot="testimonial-quote" className={cn("m-0 flex-1 text-pretty leading-relaxed", large ? "text-xl font-medium @2xl/testimonial:text-2xl" : "text-sm @4xl/testimonial:text-base", className)} {...props}>
      <p>{children}</p>
    </blockquote>
  );
}

/* ----------------------------- TestimonialRating ---------------------------- */

export interface TestimonialRatingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** From 0 to 5. Decimals fill a star partly. */
  value: number;
  max?: number;
}

const starPath = "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.4l-5.9 3.3 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z";

/** A row of stars. It is one image for screen readers: "4.5 out of 5 stars". */
export function TestimonialRating({ value, max = 5, className, ...props }: TestimonialRatingProps) {
  const v = Math.max(0, Math.min(max, value));
  return (
    <div data-slot="testimonial-rating" role="img" aria-label={`${v} out of ${max} stars`} className={cn("flex gap-0.5 text-amber-500", className)} {...props}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.max(0, Math.min(1, v - i));
        return (
          <span key={i} aria-hidden="true" className="relative inline-block size-4">
            <svg viewBox="0 0 24 24" className="absolute inset-0 size-4 fill-current opacity-25">
              <path d={starPath} />
            </svg>
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" className="size-4 fill-current">
                <path d={starPath} />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

/* ----------------------------- TestimonialAvatar ---------------------------- */

const avatarColors = ["bg-sky-500", "bg-fuchsia-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500", "bg-violet-500", "bg-teal-500", "bg-orange-500"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return avatarColors[h % avatarColors.length];
}

export interface TestimonialAvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  /** A photo. When it is missing or fails to load, coloured initials are shown. */
  src?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-12 text-base" };

/** A round photo with a fallback. It is decoration: the name is always written next to it. */
export function TestimonialAvatar({ name, src, size = "md", className, ...props }: TestimonialAvatarProps) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <span
      aria-hidden="true"
      data-slot="testimonial-avatar"
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white", sizes[size], !src || failed ? colorFor(name) : "bg-muted", className)}
      {...props}
    >
      {src && !failed ? (
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="size-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  );
}

/* ----------------------------- TestimonialAuthor ---------------------------- */

export interface TestimonialAuthorProps extends React.HTMLAttributes<HTMLElement> {
  name: string;
  /** Job and company, such as "Designer at Acme". */
  role?: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}

/** Avatar, name and role. It is the `figcaption` of the card. */
export function TestimonialAuthor({ name, role, src, size = "md", className, ...props }: TestimonialAuthorProps) {
  return (
    <figcaption data-slot="testimonial-author" className={cn("flex items-center gap-3", className)} {...props}>
      <TestimonialAvatar name={name} src={src} size={size} />
      <span className="flex min-w-0 flex-col">
        <cite className="truncate text-sm font-semibold not-italic">{name}</cite>
        {role && <span className="truncate text-xs text-muted-foreground">{role}</span>}
      </span>
    </figcaption>
  );
}

/* ---------------------------- Shared Motion Hook ---------------------------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(mq.matches);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);

  return reduced;
}

/* ---------------------------- TestimonialCarousel --------------------------- */

export interface TestimonialCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Name of the carousel for screen readers. */
  label?: string;
  /** Move to the next slide on its own, every this many milliseconds. Stops when the mouse or focus is inside, and under reduced motion. */
  autoPlay?: number;
  children: React.ReactNode;
}

/** One quote at a time. Scroll, swipe, use the buttons, the dots or the arrow keys. */
export function TestimonialCarousel({ label = "Customer reviews", autoPlay, className, children, ...props }: TestimonialCarouselProps) {
  const slides = React.Children.toArray(children);
  const n = slides.length;
  const track = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(0);
  const [hold, setHold] = React.useState(false);
  const reduced = usePrefersReducedMotion();

  const go = React.useCallback(
    (i: number) => {
      const el = track.current;
      if (!el || n === 0) return;
      const next = (i + n) % n;
      el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
      setIndex(next);
    },
    [n, reduced]
  );

  React.useEffect(() => {
    if (!autoPlay || reduced || hold || n < 2) return;
    const id = setInterval(() => go(index + 1), autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, reduced, hold, n, index, go]);

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0 || n === 0) return;
    const i = Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / el.clientWidth)));
    if (i !== index) setIndex(i);
  };

  const iconBtn =
    "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background outline-none transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:bg-muted active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-colors motion-reduce:active:scale-100 [&_svg]:size-4";
  const arrow = (d: string) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-slot="testimonial-carousel"
      className={cn("flex flex-col gap-6", className)}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
      }}
      {...props}
    >
      <div
        ref={track}
        tabIndex={0}
        aria-live={autoPlay && !hold && !reduced ? "off" : "polite"}
        onScroll={onScroll}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(index + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(index - 1);
          }
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl outline-none [scrollbar-width:none] focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} className="w-full shrink-0 snap-center">
            {slide}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous review" onClick={() => go(index - 1)} className={iconBtn}>
          {arrow("m15 6-6 6 6 6")}
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to review ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={cn(
                "h-2 cursor-pointer rounded-full outline-none transition-[width,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-colors motion-reduce:active:scale-100",
                i === index ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30 [@media(hover:hover)]:hover:bg-muted-foreground/60"
              )}
            />
          ))}
        </div>
        <button type="button" aria-label="Next review" onClick={() => go(index + 1)} className={iconBtn}>
          {arrow("m9 6 6 6-6 6")}
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- TestimonialMarquee --------------------------- */

export interface TestimonialMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Speed in pixels per second. */
  speed?: number;
  direction?: "left" | "right";
  /** Stop moving while the mouse or focus is on the row. */
  pauseOnHover?: boolean;
  /** Name of the group for screen readers. */
  label?: string;
}

/**
 * A row of cards that slides by itself, forever. Give each card a fixed width (for example `w-80`).
 * Under reduced motion it does not move, and can be scrolled by hand. The repeated copy is hidden from screen readers.
 */
export function TestimonialMarquee({ speed = 40, direction = "left", pauseOnHover = true, label = "Customer reviews", className, children, ...props }: TestimonialMarqueeProps) {
  const track = React.useRef<HTMLDivElement>(null);
  const anim = React.useRef<Animation | null>(null);
  const pausedRef = React.useRef(false);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    const safeSpeed = Math.max(1, speed);
    const start = () => {
      anim.current?.cancel();
      const half = el.scrollWidth / 2;
      if (!half) return;
      const from = direction === "left" ? 0 : -half;
      const to = direction === "left" ? -half : 0;
      const instance = el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], {
        duration: (half / safeSpeed) * 1000,
        iterations: Infinity,
        easing: "linear",
      });
      if (pausedRef.current) instance.pause();
      anim.current = instance;
    };
    start();
    const ro = new ResizeObserver(start);
    ro.observe(el);
    return () => {
      ro.disconnect();
      anim.current?.cancel();
    };
  }, [speed, direction, reduced]);

  const pause = () => {
    if (!pauseOnHover) return;
    pausedRef.current = true;
    anim.current?.pause();
  };
  const play = () => {
    if (!pauseOnHover) return;
    pausedRef.current = false;
    anim.current?.play();
  };

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="testimonial-marquee"
      tabIndex={reduced ? 0 : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") pause();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") play();
      }}
      onFocus={pause}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) play();
      }}
      className={cn(
        "relative w-full",
        reduced ? "overflow-x-auto" : "overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]",
        className
      )}
      {...props}
    >
      <div ref={track} className="flex w-max">
        <div className="flex shrink-0 gap-4 pr-4">{children}</div>
        {!reduced && (
          <div aria-hidden="true" inert className="flex shrink-0 gap-4 pr-4">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export { gridVariants };
export default Testimonial;
