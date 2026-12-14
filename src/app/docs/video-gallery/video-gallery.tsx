"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ---------------------------------- Types ---------------------------------- */

export interface VideoItem {
  /** Unique id. */
  id: string;
  title: string;
  /** A YouTube or Vimeo link, or a link to a `.mp4`, `.webm` or `.ogg` file. */
  src: string;
  /** Preview picture. When it is missing or fails to load, a coloured placeholder is shown. */
  thumbnail?: string;
  description?: string;
  /** Used for the category buttons. */
  category?: string;
  /** Shown on the card, such as "3:24". */
  duration?: string;
  /** Details shown beside the video, such as `{ Client: "Acme", Year: "2024" }`. */
  details?: Record<string, string>;
  /** Width and height of the video, such as "16/9" or "9/16". */
  aspectRatio?: string;
}

/* ---------------------------------- Icons ---------------------------------- */

type IconProps = React.SVGProps<SVGSVGElement>;
const base = (p: IconProps) => ({ "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...p });
const PlayIcon = (p: IconProps) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    {/* The triangle is nudged left in its box so it looks centered in a round button. */}
    <path transform="translate(-1.5 0)" d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z" />
  </svg>
);
const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const ChevronLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);
const ChevronRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
const SearchIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/* --------------------------------- Helpers --------------------------------- */

const tints = ["from-sky-500 to-indigo-600", "from-fuchsia-500 to-rose-600", "from-amber-500 to-orange-600", "from-emerald-500 to-teal-600", "from-violet-500 to-purple-700"];
const tintOf = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return tints[h % tints.length];
};

type Source = { kind: "embed"; url: string } | { kind: "file"; url: string };

/** Turns a YouTube, Vimeo or file link into something the player can use. */
export function getSource(src: string): Source {
  try {
    const u = new URL(src);
    const host = u.hostname.replace(/^www\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) id = u.searchParams.get("v") ?? (u.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ?? null);
    if (id) return { kind: "embed", url: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1` };
    if (host.endsWith("vimeo.com")) {
      const vid = u.pathname.match(/(\d+)/)?.[1];
      if (vid) return { kind: "embed", url: `https://player.vimeo.com/video/${vid}` };
    }
  } catch {
    /* A relative path is treated as a file. */
  }
  return { kind: "file", url: src };
}

function withAutoplay(url: string) {
  return url + (url.includes("?") ? "&" : "?") + "autoplay=1";
}

/* ------------------------------ VideoGallery ------------------------------- */

/** The section. It measures its own width, so the layout also fits a narrow column. */
export const VideoGallery = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, children, ...props }, ref) => (
  <section ref={ref} data-slot="video-gallery" className={cn("@container/vg w-full bg-background text-foreground", className)} {...props}>
    <div className="mx-auto w-full max-w-6xl px-4 py-12 @2xl/vg:px-6 @2xl/vg:py-16">{children}</div>
  </section>
));
VideoGallery.displayName = "VideoGallery";

export interface VideoGalleryHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The element for the title. Use `div` when the page already has the headings it needs. */
  as?: "h1" | "h2" | "h3" | "div";
}

export function VideoGalleryHeader({ title, description, as: Tag = "h2", className, children, ...props }: VideoGalleryHeaderProps) {
  return (
    <div data-slot="video-gallery-header" className={cn("mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 text-center", className)} {...props}>
      <Tag className="text-balance text-3xl font-bold tracking-tight @2xl/vg:text-4xl" {...(Tag === "div" ? { role: "heading", "aria-level": 2 } : {})}>
        {title}
      </Tag>
      {description && <p className="text-pretty text-base text-muted-foreground @2xl/vg:text-lg">{description}</p>}
      {children}
    </div>
  );
}

/* -------------------------------- Thumbnail -------------------------------- */

function Thumbnail({ item, className }: { item: VideoItem; className?: string }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [item.thumbnail]);
  return (
    <span aria-hidden="true" className={cn("relative block overflow-hidden bg-muted", className)} style={{ aspectRatio: item.aspectRatio ?? "16/9" }}>
      {item.thumbnail && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.thumbnail}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/card:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <span className={cn("block size-full bg-gradient-to-br", tintOf(item.title))} />
      )}
    </span>
  );
}

function PlayBadge({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex size-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/card:scale-110 group-active/card:scale-95 motion-reduce:transition-none motion-reduce:group-active/card:scale-100", className)}>
      <PlayIcon className="size-5" />
    </span>
  );
}

/* --------------------------------- VideoCard ------------------------------- */

const cardVariants = cva("group/card relative block w-full cursor-pointer text-left outline-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50", {
  variants: {
    variant: {
      /** Picture on top, text under it, in a bordered card. */
      cards: "flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:shadow-lg",
      /** Picture fills the card, text sits on a dark gradient. */
      overlay: "overflow-hidden rounded-2xl bg-muted text-white",
      /** A small picture beside the text, in a row. */
      list: "flex items-start gap-4 rounded-2xl border bg-card p-3 text-card-foreground transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:shadow-md",
    },
  },
  defaultVariants: { variant: "cards" },
});

export interface VideoCardProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title">, VariantProps<typeof cardVariants> {
  item: VideoItem;
}

/** One video. The whole card is a button that opens the player, so the title is plain text (a button cannot hold a heading). */
export function VideoCard({ item, variant = "cards", className, ...props }: VideoCardProps) {
  const v = variant ?? "cards";
  const title = (
    <span className={cn("block font-semibold leading-snug", v === "list" ? "text-base" : "text-lg")}>{item.title}</span>
  );
  const duration = item.duration && <span className="rounded bg-black/75 px-1.5 py-0.5 text-xs font-medium tabular-nums text-white">{item.duration}</span>;
  const chip = item.category && <span className={cn("text-xs font-medium uppercase tracking-wide", v === "overlay" ? "text-white/80" : "text-muted-foreground")}>{item.category}</span>;
  return (
    <button type="button" data-slot="video-card" aria-haspopup="dialog" aria-label={`Play ${item.title}${item.duration ? `, ${item.duration}` : ""}`} className={cn(cardVariants({ variant }), className)} {...props}>
      {v === "overlay" ? (
        <>
          <Thumbnail item={item} className="w-full" />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayBadge />
          </span>
          <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-14">
            {chip}
            {title}
          </span>
          {duration && <span className="absolute right-3 top-3">{duration}</span>}
        </>
      ) : v === "list" ? (
        <>
          <span className="relative block w-32 shrink-0 @xl/vg:w-44">
            <Thumbnail item={item} className="w-full rounded-xl" />
            <span className="absolute inset-0 flex items-center justify-center">
              <PlayBadge className="size-9 [&_svg]:size-4" />
            </span>
            {duration && <span className="absolute bottom-1.5 right-1.5">{duration}</span>}
          </span>
          <span className="flex min-w-0 flex-col gap-1 py-0.5">
            {chip}
            {title}
            {item.description && <span className="line-clamp-2 text-sm text-muted-foreground">{item.description}</span>}
          </span>
        </>
      ) : (
        <>
          <span className="relative block">
            <Thumbnail item={item} className="w-full" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/card:bg-black/25">
              <PlayBadge />
            </span>
            {duration && <span className="absolute bottom-2 right-2">{duration}</span>}
          </span>
          <span className="flex flex-1 flex-col gap-1.5 p-4">
            {chip}
            {title}
            {item.description && <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.description}</span>}
          </span>
        </>
      )}
    </button>
  );
}

/* --------------------------------- Player ---------------------------------- */

export interface VideoPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  item: VideoItem;
  /** Start playing at once, without showing the preview picture first. */
  autoPlay?: boolean;
}

/**
 * Shows the preview picture with a play button. The video is only loaded after the button is pressed,
 * so the page stays fast and no third party site is contacted before the user asks for it.
 */
export function VideoPlayer({ item, autoPlay = false, className, ...props }: VideoPlayerProps) {
  const [playing, setPlaying] = React.useState(autoPlay);
  React.useEffect(() => setPlaying(autoPlay), [item.id, autoPlay]);
  const source = getSource(item.src);
  return (
    <div data-slot="video-player" className={cn("relative w-full overflow-hidden bg-black", className)} style={{ aspectRatio: item.aspectRatio ?? "16/9" }} {...props}>
      {playing ? (
        source.kind === "embed" ? (
          <iframe
            key={item.id}
            src={withAutoplay(source.url)}
            title={item.title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          // eslint-disable-next-line jsx-a11y/media-has-caption
          <video key={item.id} src={source.url} poster={item.thumbnail} controls autoPlay playsInline className="absolute inset-0 size-full object-contain" />
        )
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${item.title}`} className="group/card absolute inset-0 cursor-pointer outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-white/70">
          <Thumbnail item={item} className="absolute inset-0 size-full" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
            <PlayBadge className="size-16 [&_svg]:size-7" />
          </span>
        </button>
      )}
    </div>
  );
}

/* --------------------------------- Dialog ---------------------------------- */

export interface VideoDialogProps {
  /** The video to show. Pass `null` to close. */
  item: VideoItem | null;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  /** Text such as "2 of 5", shown in the header. */
  position?: string;
}

/**
 * A window for one video, made with the native `dialog` element, so the browser keeps focus inside,
 * closes it with Escape and hides the page behind it from screen readers.
 */
export function VideoDialog({ item, onClose, onPrevious, onNext, position }: VideoDialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  const isOpen = Boolean(item);

  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) {
      d.showModal();
    } else if (!isOpen && d.open) {
      d.close();
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [isOpen]);

  if (!item) return null;
  const nav = "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background outline-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:bg-muted active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4";
  const entries = item.details ? Object.entries(item.details) : [];

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-slot="video-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "IFRAME" || tag === "VIDEO" || tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "ArrowLeft" && onPrevious) onPrevious();
        if (e.key === "ArrowRight" && onNext) onNext();
      }}
      className="m-auto max-h-[92vh] w-[min(64rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border bg-background p-0 text-foreground shadow-2xl transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 starting:scale-[0.96] motion-reduce:starting:scale-100 backdrop:bg-black/70 backdrop:backdrop-blur-sm backdrop:transition-opacity backdrop:duration-200 backdrop:ease-[cubic-bezier(0.23,1,0.32,1)] starting:backdrop:opacity-0"
    >
      <div className="flex max-h-[92vh] flex-col overflow-y-auto">
        <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {position}
          </p>
          <div className="flex items-center gap-2">
            {onPrevious && (
              <button type="button" onClick={onPrevious} aria-label="Previous video" className={nav}>
                <ChevronLeftIcon />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Next video" className={nav}>
                <ChevronRightIcon />
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close" className={nav} autoFocus>
              <CloseIcon />
            </button>
          </div>
        </div>
        <VideoPlayer item={item} className="max-h-[60vh] w-full" />
        <div className="grid gap-6 p-5 @container @xl:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
          <div>
            {item.category && <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{item.category}</p>}
            <h2 id={titleId} className="mt-1 text-xl font-semibold tracking-tight">
              {item.title}
            </h2>
            {item.description && <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
          </div>
          {entries.length > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 self-start text-sm">
              {entries.map(([k, v]) => (
                <React.Fragment key={k}>
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </React.Fragment>
              ))}
            </dl>
          )}
        </div>
      </div>
    </dialog>
  );
}

/* ------------------------------ VideoGalleryGrid --------------------------- */

const gridVariants = cva("m-0 grid list-none gap-4 p-0 @4xl/vg:gap-6", {
  variants: {
    columns: {
      2: "@xl/vg:grid-cols-2",
      3: "@xl/vg:grid-cols-2 @4xl/vg:grid-cols-3",
      4: "grid-cols-2 @3xl/vg:grid-cols-3 @5xl/vg:grid-cols-4",
    },
  },
  defaultVariants: { columns: 3 },
});

export interface VideoGalleryGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect">, VariantProps<typeof gridVariants> {
  items: VideoItem[];
  /** The style of the cards. */
  variant?: "cards" | "overlay" | "list";
  /** Show a search field. */
  searchable?: boolean;
  /** Show buttons to filter by `category`. */
  categories?: boolean;
  searchLabel?: string;
  emptyText?: string;
  /** Called when a video is opened. */
  onOpen?: (item: VideoItem) => void;
}

/** The cards, with optional search and topic buttons. Pressing a card opens the video in a `VideoDialog`. */
export function VideoGalleryGrid({ items, variant = "cards", columns, searchable = false, categories = false, searchLabel = "Search videos", emptyText = "No videos match your search.", onOpen, className, ...props }: VideoGalleryGridProps) {
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string | null>(null);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const lastTrigger = React.useRef<HTMLElement | null>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const firstRun = React.useRef(true);

  const cats = Array.from(new Set(items.map((i) => i.category).filter(Boolean))) as string[];
  const q = query.trim().toLowerCase();
  const shown = items.filter((it) => (!category || it.category === category) && (!q || `${it.title} ${it.description ?? ""} ${it.category ?? ""}`.toLowerCase().includes(q)));
  const index = shown.findIndex((i) => i.id === openId);
  const current = index >= 0 ? shown[index] : null;

  // When the category changes, the cards fade and rise in one after another (never on search typing).
  // Uses the Web Animations API with cleanup on re-run, and drops movement for reduced motion.
  React.useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animations = Array.from(listRef.current?.children ?? []).map((el, i) =>
      el.animate(
        reduced
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: "translateY(8px) scale(0.98)" },
              { opacity: 1, transform: "none" },
            ],
        reduced
          ? { duration: 150, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
          : { duration: 220, delay: Math.min(i, 6) * 30, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }
      )
    );
    return () => animations.forEach((a) => a.cancel());
  }, [category]);

  const open = (item: VideoItem, el: HTMLElement) => {
    lastTrigger.current = el;
    setOpenId(item.id);
    onOpen?.(item);
  };
  const close = () => {
    setOpenId(null);
    lastTrigger.current?.focus();
  };
  const go = (d: number) => {
    if (index < 0 || shown.length === 0) return;
    setOpenId(shown[(index + d + shown.length) % shown.length].id);
  };

  const pill = "inline-flex h-8 cursor-pointer whitespace-nowrap items-center rounded-full border px-3 text-sm outline-none transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50";
  const cols = variant === "list" ? undefined : columns ?? 3;

  return (
    <div data-slot="video-gallery-grid" className={cn("flex flex-col gap-6", className)} {...props}>
      {(searchable || (categories && cats.length > 0)) && (
        <div className="flex flex-col gap-3 @4xl/vg:flex-row @4xl/vg:items-center @4xl/vg:justify-between">
          {categories && cats.length > 0 && (
            <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] @4xl/vg:flex-wrap @4xl/vg:overflow-visible [&::-webkit-scrollbar]:hidden [&>button]:shrink-0">
              {[null, ...cats].map((c) => (
                <button key={c ?? "all"} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={cn(pill, category === c ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground")}>
                  {c ?? "All"}
                </button>
              ))}
            </div>
          )}
          {searchable && (
            <div role="search" className="relative order-first w-full @4xl/vg:order-none @4xl/vg:max-w-xs">
              <label htmlFor={`${id}-search`} className="sr-only">
                {searchLabel}
              </label>
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id={`${id}-search`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`${searchLabel}…`}
                autoComplete="off"
                className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>
          )}
        </div>
      )}
      <p role="status" className="sr-only">
        {q || category ? `${shown.length} ${shown.length === 1 ? "video" : "videos"} found` : ""}
      </p>

      {shown.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <ul ref={listRef} role="list" className={cn(variant === "list" ? "m-0 flex list-none flex-col gap-3 p-0" : gridVariants({ columns: cols }))}>
          {shown.map((item) => (
            <li key={item.id}>
              <VideoCard item={item} variant={variant} onClick={(e) => open(item, e.currentTarget)} />
            </li>
          ))}
        </ul>
      )}

      <VideoDialog item={current} onClose={close} onPrevious={shown.length > 1 ? () => go(-1) : undefined} onNext={shown.length > 1 ? () => go(1) : undefined} position={current ? `${index + 1} of ${shown.length}` : undefined} />
    </div>
  );
}

/* ------------------------------- VideoPlaylist ----------------------------- */

export interface VideoPlaylistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: VideoItem[];
  /** Id of the video that is selected first. Defaults to the first. */
  defaultId?: string;
  /** Name of the list for screen readers. */
  label?: string;
}

/** One big player with a list of videos beside it. Choosing a video in the list loads it into the player. */
export function VideoPlaylist({ items, defaultId, label = "Playlist", className, ...props }: VideoPlaylistProps) {
  const [id, setId] = React.useState(defaultId ?? items[0]?.id);
  const current = items.find((i) => i.id === id) ?? items[0];
  if (!current) return null;
  return (
    <div data-slot="video-playlist" className={cn("grid gap-6 @3xl/vg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]", className)} {...props}>
      <div className="min-w-0">
        <VideoPlayer item={current} className="rounded-2xl" />
        <div className="mt-4">
          {current.category && <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{current.category}</p>}
          <div role="heading" aria-level={3} className="mt-1 text-xl font-semibold tracking-tight">
            {current.title}
          </div>
          {current.description && <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{current.description}</p>}
        </div>
      </div>
      <ul aria-label={label} role="list" className="m-0 flex list-none flex-col gap-2 p-0 @3xl/vg:max-h-[28rem] @3xl/vg:overflow-y-auto">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-current={item.id === current.id}
              onClick={() => setId(item.id)}
              className={cn(
                "group/card flex w-full cursor-pointer items-center gap-3 rounded-xl border p-2 text-left outline-none transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:bg-muted active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                item.id === current.id && "border-primary bg-muted"
              )}
            >
              <Thumbnail item={{ ...item, aspectRatio: "16/9" }} className="w-24 shrink-0 rounded-lg" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 block text-sm font-medium leading-snug">{item.title}</span>
                {item.duration && <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground">{item.duration}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { gridVariants as videoGalleryGridVariants, cardVariants as videoCardVariants };
export default VideoGallery;
