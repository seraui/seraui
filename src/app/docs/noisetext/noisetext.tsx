import * as React from "react";
import { cn } from "@/lib/utils";

// Grain drawn by the browser itself, so there is no image file or network request.
const NOISE =
  "url(\"data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>" +
      "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>" +
      "<feColorMatrix type='saturate' values='0'/></filter>" +
      "<rect width='100%' height='100%' filter='url(#n)'/></svg>"
  ) +
  "\")";

export interface NoiseTextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Strength of the grain, from 0 to 1. */
  intensity?: number;
  /** Show the frosted glass plate behind the text. */
  glass?: boolean;
  /** Roughen the letters themselves with speckled grain. */
  grainyText?: boolean;
  /** Make the plate grain flicker like TV static. Needs `glass`. */
  animated?: boolean;
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
}

function NoiseText({
  children,
  intensity = 0.25,
  glass = true,
  grainyText = false,
  animated = false,
  as: Tag = "span",
  className,
  ...props
}: NoiseTextProps) {
  // Each instance needs its own filter id. Colons from useId are not valid inside url(#...).
  const filterId = `noise-text-${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const strength = Math.min(1, Math.max(0, Number.isFinite(intensity) ? intensity : 0.25));

  return (
    <Tag
      data-slot="noise-text"
      className={cn(
        "relative inline-block w-fit text-foreground",
        glass &&
          "rounded-xl border border-border/70 bg-background/50 px-4 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_8px_30px_rgb(0_0_0/0.12)] backdrop-blur-xl backdrop-saturate-150",
        className
      )}
      {...props}
    >
      {glass && (
        <span
          aria-hidden="true"
          data-slot="noise-text-grain"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] mix-blend-overlay"
          style={{ opacity: strength }}
        >
          {/* Oversized so the animated transform never exposes an edge. */}
          <span
            className={cn(
              "absolute -inset-12",
              animated && "animate-noise-text-shift motion-reduce:animate-none"
            )}
            style={{ backgroundImage: NOISE, backgroundSize: "160px 160px" }}
          />
        </span>
      )}
      {grainyText && (
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
          <filter id={filterId} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
            {/* Turn the noise into a mask. More strength means more letter pixels are removed. */}
            <feColorMatrix
              in="noise"
              type="matrix"
              values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 ${(-6 + 1.6 - strength * 1.2).toFixed(2)}`}
              result="mask"
            />
            <feComposite in="SourceGraphic" in2="mask" operator="in" />
          </filter>
        </svg>
      )}
      <span className="relative z-10 inline-block" style={grainyText ? { filter: `url(#${filterId})` } : undefined}>
        {children}
      </span>
    </Tag>
  );
}

export { NoiseText };
export default NoiseText;
