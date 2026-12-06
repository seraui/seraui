"use client";

import { useState } from "react";
import { MagicCard } from "./magic";

const Heart = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const Verified = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...p}>
    <polygon fill="#42a5f5" points="29.62 3 33.053 8.308 39.367 8.624 39.686 14.937 44.997 18.367 42.116 23.995 45 29.62 39.692 33.053 39.376 39.367 33.063 39.686 29.633 44.997 24.005 42.116 18.38 45 14.947 39.692 8.633 39.376 8.314 33.063 3.003 29.633 5.884 24.005 3 18.38 8.308 14.947 8.624 8.633 14.937 8.314 18.367 3.003 23.995 5.884" />
    <polygon fill="#fff" points="21.396 31.255 14.899 24.76 17.021 22.639 21.428 27.046 30.996 17.772 33.084 19.926" />
  </svg>
);
const Star = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
  </svg>
);

const skills = ["UI/UX Design", "React", "Node.js", "Public Speaking", "Mentorship"];
const stats = [
  { label: "Posts", value: "404" },
  { label: "Likes", value: "1.6k" },
  { label: "Reviews", value: "26" },
];

export default function MagicView() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex w-full justify-center p-4">
      <MagicCard className="w-full max-w-sm">
        {/* cover */}
        <div className="relative h-28 overflow-hidden bg-gradient-to-br from-violet-500 via-sky-500 to-pink-500">
          <div className="absolute -right-8 -top-12 size-40 rounded-full bg-white/25 blur-2xl" />
          <div className="absolute -bottom-16 left-10 size-40 rounded-full bg-fuchsia-300/30 blur-2xl" />
        </div>

        <div className="px-6 pb-6">
          {/* avatar + actions on one row, so nothing overlaps */}
          <div className="flex items-end justify-between">
            <div className="relative -mt-12">
              <div className="flex size-24 items-center justify-center rounded-full border-4 border-card bg-gradient-to-br from-amber-400 to-rose-500 text-3xl font-bold text-white">
                ZW
              </div>
              <span role="img" aria-label="Online" className="absolute bottom-1.5 right-1.5 size-4 rounded-full border-2 border-card bg-green-500" />
            </div>
            <div className="flex items-center gap-2 pt-3">
              <button
                type="button"
                aria-pressed={liked}
                aria-label="Like"
                onClick={() => setLiked((v) => !v)}
                className="inline-flex size-9 items-center justify-center rounded-full border outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Heart className={liked ? "size-4 text-red-500" : "size-4 text-muted-foreground"} />
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Follow
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <div role="heading" aria-level={3} className="text-xl font-bold tracking-tight">Zane Whitaker</div>
            <Verified className="size-5" />
          </div>
          <p className="text-sm text-muted-foreground">@zane</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            I will inspire 10 million people to do what they love the best they can!
          </p>

          <div className="mt-5 grid grid-cols-3 divide-x rounded-xl border bg-muted/40 py-3 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-lg font-bold leading-tight">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex text-amber-400" role="img" aria-label="4 out of 5 stars">
              {[0, 1, 2, 3].map((i) => <Star key={i} className="size-4" />)}
              <Star className="size-4 text-muted" />
            </div>
            <span className="text-sm text-muted-foreground">4.0 rating</span>
          </div>
        </div>

        <div className="border-t px-6 py-5">
          <div role="heading" aria-level={4} className="mb-3 text-sm font-semibold">Skills &amp; Expertise</div>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">{s}</span>
            ))}
          </div>
        </div>
      </MagicCard>
    </div>
  );
}
