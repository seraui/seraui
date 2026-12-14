import * as React from "react";

import { cn } from "@/lib/utils";

// An endless scrolling strip. The motion is pure CSS (the `animate-marquee`
// utilities in globals.css), so it runs on the GPU and costs no JavaScript.

export type MarqueeProps = React.ComponentProps<"div"> & {
  /** Scroll up instead of sideways. */
  vertical?: boolean;
  /** Reverse the direction. */
  reverse?: boolean;
  /** Pause while the pointer is over it or something inside has focus. */
  pauseOnHover?: boolean;
  /** Seconds for one full loop. Lower is faster. Default 40. */
  duration?: number;
  /** Space between items, as a CSS length. Default "1rem". */
  gap?: string;
  /** How many times the content is repeated. Raise it if the content is short. Default 4. */
  repeat?: number;
  /** Fade the edges out. Default false. */
  fade?: boolean;
};

export function Marquee({
  children,
  className,
  vertical = false,
  reverse = false,
  pauseOnHover = false,
  duration = 40,
  gap = "1rem",
  repeat = 4,
  fade = false,
  style,
  ...props
}: MarqueeProps) {
  // Guard against 0, negative or fractional values.
  const copies = Math.max(1, Math.floor(repeat) || 1);
  const dir = vertical ? "to bottom" : "to right";

  return (
    <div
      data-slot="marquee"
      data-orientation={vertical ? "vertical" : "horizontal"}
      {...props}
      className={cn(
        "group/marquee flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        className
      )}
      style={
        {
          "--gap": gap,
          gap,
          ...(fade && {
            maskImage: `linear-gradient(${dir}, transparent, black 10%, black 90%, transparent)`,
            WebkitMaskImage: `linear-gradient(${dir}, transparent, black 10%, black 90%, transparent)`,
          }),
          ...style,
        } as React.CSSProperties
      }
    >
      {Array.from({ length: copies }, (_, i) => (
        <div
          key={i}
          // Only the first copy is read by screen readers; the rest are repeats.
          aria-hidden={i > 0 || undefined}
          // inert also removes focusable children (links, buttons) of the repeats from tab order.
          inert={i > 0 || undefined}
          className={cn(
            "flex shrink-0 justify-around",
            vertical ? "animate-marquee-vertical flex-col" : "animate-marquee flex-row",
            reverse && "[animation-direction:reverse]",
            pauseOnHover &&
              "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
            "will-change-transform motion-reduce:animate-none"
          )}
          // Set the duration here: a var() inside the theme value would resolve once at the root.
          style={{ gap, animationDuration: `${duration}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export default Marquee;
