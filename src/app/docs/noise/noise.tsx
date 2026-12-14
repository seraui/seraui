"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NoiseProps extends React.HTMLAttributes<HTMLElement> {
  /** Grain strength, from 0 to 1. */
  intensity?: number;
  /** Grain size. 1 is fine, larger is coarser. */
  grainSize?: number;
  /** Shift the grain like film. Off for reduced motion. */
  animated?: boolean;
  /** How the grain mixes with the background. */
  blend?: "overlay" | "soft-light" | "multiply" | "normal";
  as?: React.ElementType;
}

const BLEND = {
  overlay: "mix-blend-overlay",
  "soft-light": "mix-blend-soft-light",
  multiply: "mix-blend-multiply",
  normal: "mix-blend-normal",
} as const;

function Noise({
  intensity = 0.35,
  grainSize = 1,
  animated = false,
  blend = "overlay",
  as: Component = "div",
  className,
  children,
  style,
  ...props
}: NoiseProps) {
  // A small tiling noise image made by the browser, so there is no canvas loop.
  const tile = React.useMemo(() => {
    const freq = (0.9 / Math.max(grainSize, 0.25)).toFixed(3);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1'/><feComponentTransfer><feFuncR type='linear' slope='2.4' intercept='-0.7'/><feFuncG type='linear' slope='2.4' intercept='-0.7'/><feFuncB type='linear' slope='2.4' intercept='-0.7'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }, [grainSize]);

  return (
    <Component
      data-slot="noise"
      className={cn("relative isolate overflow-hidden", className)}
      style={style}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-0",
          BLEND[blend],
          animated
            ? "-inset-1/2 animate-noise-shift will-change-transform motion-reduce:animate-none"
            : "inset-0"
        )}
        style={{
          backgroundImage: tile,
          backgroundSize: `${200 * grainSize}px ${200 * grainSize}px`,
          opacity: Math.min(1, Math.max(0, intensity)),
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}

export { Noise };
export default Noise;
