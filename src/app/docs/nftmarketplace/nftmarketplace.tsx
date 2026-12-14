"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NftCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Image address. Without it, a gradient made from the title is shown. */
  image?: string;
  /** Creator or collection name. */
  creator?: string;
  /** Current price, as text or number. */
  price: string | number;
  currency?: string;
  /** Text above the price. */
  priceLabel?: string;
  /** Last bid, shown under the title. */
  lastBid?: string;
  /** When the auction ends. A date or a timestamp in ms. Leave out for a fixed-price item. */
  endsAt?: Date | number;
  /** Edition label, such as "1/1". */
  edition?: string;
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  /** Called when the button is pressed. Without it, no button is shown. */
  onAction?: () => void;
  actionLabel?: string;
  /** Link for the title. Makes the whole card clickable. */
  href?: string;
}

const EthIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 22.67 5.33 14 12 17.33 18.67 14 12 22.67Z" />
    <path d="M12 1.33 5.33 12.67 12 16V1.33Z" fillOpacity=".6" />
    <path d="M12 1.33 18.67 12.67 12 16V1.33Z" fillOpacity=".8" />
  </svg>
);
const ClockIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);
const HeartIcon = ({ filled, ...p }: React.SVGProps<SVGSVGElement> & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

function hashHue(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Time left as "2d 03h", "08:10:00", or null when the auction is over. */
export function formatTimeLeft(ms: number) {
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}d ${pad(h)}h`;
  return `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
}

function useCountdown(endsAt?: Date | number) {
  const end = endsAt === undefined ? undefined : new Date(endsAt).getTime();
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (end === undefined) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [end]);
  if (end === undefined) return { kind: "none" as const };
  if (now === null) return { kind: "pending" as const };
  const left = end - now;
  return left > 0 ? { kind: "live" as const, text: formatTimeLeft(left)! } : { kind: "ended" as const };
}

export function NftCard({
  title,
  image,
  creator,
  price,
  currency = "ETH",
  priceLabel = "Price",
  lastBid,
  endsAt,
  edition,
  liked,
  defaultLiked = false,
  onLikedChange,
  onAction,
  actionLabel = "Place bid",
  href,
  className,
  ...props
}: NftCardProps) {
  const [innerLiked, setInnerLiked] = React.useState(defaultLiked);
  const isLiked = liked ?? innerLiked;
  const clock = useCountdown(endsAt);
  const ended = clock.kind === "ended";
  const hue = hashHue(title);

  return (
    // The outer box never moves, so the pointer stays over it while the card lifts.
    <div
      data-slot="nft-card"
      className={cn("group/nft relative", className)}
      {...(props as React.HTMLAttributes<HTMLDivElement>)}
    >
    <div className="h-full transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover/nft:-translate-y-1 motion-reduce:transition-none">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-2xl shadow-xl opacity-0 transition-opacity duration-300 group-hover/nft:opacity-100 motion-reduce:transition-none"
    />
    <article
      className="relative h-full overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm"
    >
      <div className="p-2">
        <div className="relative isolate aspect-square overflow-hidden rounded-xl">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="size-full object-cover transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover/nft:scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="relative size-full overflow-hidden transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover/nft:scale-105"
              style={{ background: `linear-gradient(135deg, hsl(${hue} 80% 55%), hsl(${(hue + 70) % 360} 80% 45%))` }}
            >
              <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 20% 15%, hsl(${(hue + 140) % 360} 90% 65% / .75), transparent 55%), radial-gradient(circle at 85% 90%, hsl(${(hue + 30) % 360} 90% 70% / .6), transparent 55%)` }} />
              <div className="absolute inset-[18%] rotate-12 rounded-3xl border border-white/40 bg-white/15" />
            </div>
          )}

          {clock.kind !== "none" && (
            <div
              role={clock.kind === "live" ? "timer" : undefined}
              className="absolute left-2 top-2 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white"
            >
              <ClockIcon className={cn("size-3.5", ended ? "text-white/60" : "text-cyan-300")} />
              <span className="tabular-nums">
                {clock.kind === "live" ? clock.text : clock.kind === "ended" ? "Ended" : "--:--:--"}
              </span>
            </div>
          )}

          <button
            type="button"
            aria-pressed={isLiked}
            aria-label={isLiked ? `Unlike ${title}` : `Like ${title}`}
            onClick={() => {
              const next = !isLiked;
              if (liked === undefined) setInnerLiked(next);
              onLikedChange?.(next);
            }}
            className="absolute right-2 top-2 z-10 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white outline-none transition-[color,transform] duration-150 ease-out motion-safe:active:scale-[0.92] hover:text-red-400 focus-visible:ring-[3px] focus-visible:ring-white/60"
          >
            <HeartIcon className={cn("size-4", isLiked && "text-red-500")} filled={isLiked} />
          </button>

          {edition && (
            <span className="absolute bottom-2 left-2 rounded-md bg-black/65 px-2 py-0.5 text-xs font-medium text-white">
              {edition}
            </span>
          )}
        </div>

        <div className="space-y-3 px-1.5 pb-1.5 pt-3">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div role="heading" aria-level={3} className="truncate text-base font-bold">
                {href ? (
                  <a href={href} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50">
                    {title}
                  </a>
                ) : (
                  title
                )}
              </div>
              <EthIcon className="size-5 shrink-0 text-muted-foreground" />
            </div>
            {(creator || lastBid) && (
              <p className="truncate text-xs text-muted-foreground">
                {creator}
                {creator && lastBid ? " · " : ""}
                {lastBid && `Last bid ${lastBid}`}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-2 gap-y-2">
            <div>
              <p className="text-xs text-muted-foreground">{priceLabel}</p>
              <p className="text-lg font-bold leading-tight text-cyan-600 dark:text-cyan-400">
                {price} {currency}
              </p>
            </div>
            {onAction && (
              <button
                type="button"
                disabled={ended}
                onClick={onAction}
                className="relative z-10 inline-flex h-9 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground outline-none transition-[color,background-color,transform] duration-150 ease-out motion-safe:active:scale-[0.97] hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
              >
                {ended ? "Ended" : actionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
    </div>
    </div>
  );
}

export default NftCard;
