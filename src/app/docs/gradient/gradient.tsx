"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const gradientPresets = {
  neon: ["#db2777", "#9333ea", "#3b82f6"],
  sunset: ["#f59e0b", "#ef4444", "#d946ef"],
  ocean: ["#06b6d4", "#3b82f6", "#8b5cf6"],
  forest: ["#84cc16", "#10b981", "#06b6d4"],
} as const;

export interface GradientProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A preset name, or your own list of CSS colours. */
  colors?: keyof typeof gradientPresets | string[];
  /** Thickness of the border, in px. */
  borderWidth?: number;
  /** Glow strength: off, soft or strong. Strong is also what you get on hover. */
  glow?: "none" | "soft" | "strong";
  /** Move the gradient slowly. */
  animated?: boolean;
  /** Seconds for one loop of the animation. */
  duration?: number;
  /** Corner radius of the card, in px. */
  radius?: number;
  /** Give the inside a solid card background. Turn off if your content has its own. */
  surface?: boolean;
  /** Brighten the glow when the card is hovered or focused. */
  hoverGlow?: boolean;
}

const css = `
@keyframes sera-gradient-move{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@media (prefers-reduced-motion:reduce){[data-slot="gradient-card"] [data-gradient-layer]{animation:none!important}}
`;

export function Gradient({
  children,
  className,
  colors = "neon",
  borderWidth = 2,
  glow = "soft",
  animated = true,
  duration = 4,
  radius = 12,
  surface = true,
  hoverGlow = true,
  style,
  ...props
}: GradientProps) {
  const list = typeof colors === "string" ? [...gradientPresets[colors]] : colors;
  const bg = `linear-gradient(90deg, ${[...list, list[0]].join(", ")})`;
  const layer: React.CSSProperties = {
    backgroundImage: bg,
    backgroundSize: "200% 200%",
    animation: animated ? `sera-gradient-move ${duration}s ease-in-out infinite` : undefined,
  };

  return (
    <div
      data-slot="gradient-card"
      className={cn("group/gradient relative", className)}
      style={{ borderRadius: radius, ...style }}
      {...props}
    >
      <style href="sera-gradient-card" precedence="default">
        {css}
      </style>
      {glow !== "none" && (
        <div
          aria-hidden="true"
          data-gradient-layer=""
          className={cn(
            "pointer-events-none absolute -inset-2 rounded-[inherit] blur-2xl transition-opacity duration-500 motion-reduce:transition-none",
            glow === "strong" ? "opacity-100" : "opacity-60",
            hoverGlow &&
              "group-hover/gradient:opacity-100 group-focus-within/gradient:opacity-100"
          )}
          style={layer}
        />
      )}
      <div
        data-gradient-layer=""
        className="relative rounded-[inherit]"
        style={{ ...layer, padding: borderWidth }}
      >
        <div
          className={cn(surface && "bg-card text-card-foreground")}
          style={{ borderRadius: Math.max(0, radius - borderWidth) }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Gradient;
