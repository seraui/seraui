import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlowLineProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /**
   * CSS offset, for example `50%` or `120px`. With it the line is absolutely
   * positioned inside a `relative` parent. Without it the line sits in the flow.
   */
  position?: string;
  /** Any CSS color, including variables such as `var(--primary)`. */
  color?: string;
  /** Core line thickness in px. */
  thickness?: number;
  /** Glow strength from 0 to 1. */
  glow?: number;
  /** `pulse` breathes, `sweep` sends a bright spot along the line. */
  animation?: "none" | "pulse" | "sweep";
  /** Fade both ends to transparent. */
  fade?: boolean;
}

function GlowLine({
  orientation = "horizontal",
  position,
  color = "var(--primary)",
  thickness = 1,
  glow = 0.8,
  animation = "none",
  fade = true,
  className,
  style,
  ...props
}: GlowLineProps) {
  const vertical = orientation === "vertical";
  const dir = vertical ? "to bottom" : "to right";
  const strength = Math.min(Math.max(glow, 0), 1);

  const line = fade
    ? `linear-gradient(${dir}, transparent, ${color} 15%, ${color} 85%, transparent)`
    : color;
  const core = fade
    ? `linear-gradient(${dir}, transparent, color-mix(in oklab, ${color}, white 70%) 15%, color-mix(in oklab, ${color}, white 70%) 85%, transparent)`
    : `color-mix(in oklab, ${color}, white 70%)`;

  const size = vertical ? { width: thickness } : { height: thickness };
  const halo = (blur: number, scale: number, alpha: number): React.CSSProperties => ({
    ...(vertical
      ? { width: thickness * scale, left: "50%", top: 0, bottom: 0, transform: "translateX(-50%)" }
      : { height: thickness * scale, top: "50%", left: 0, right: 0, transform: "translateY(-50%)" }),
    background: line,
    filter: `blur(${blur}px)`,
    opacity: alpha * strength,
  });

  return (
    <div
      data-slot="glow-line"
      aria-hidden="true"
      className={cn(
        "pointer-events-none",
        position !== undefined
          ? vertical
            ? "absolute inset-y-0 -translate-x-1/2"
            : "absolute inset-x-0 -translate-y-1/2"
          : vertical
            ? "relative h-full"
            : "relative w-full",
        className
      )}
      style={{
        ...size,
        ...(position !== undefined ? (vertical ? { left: position } : { top: position }) : null),
        ...style,
      }}
      {...props}
    >
      <span
        className={cn(
          "absolute inset-0",
          animation === "pulse" && "animate-glow-pulse motion-reduce:animate-none"
        )}
      >
        <span className="absolute" style={halo(14, 14, 0.55)} />
        <span className="absolute" style={halo(5, 6, 0.9)} />
      </span>
      <span className="absolute inset-0" style={{ background: core }} />
      {animation === "sweep" && (
        <span className="absolute inset-0 overflow-hidden motion-reduce:hidden">
          <span
            className={cn(
              "absolute",
              vertical
                ? "inset-x-0 top-0 h-1/4 animate-glow-sweep-y"
                : "inset-y-0 left-0 w-1/4 animate-glow-sweep-x",
              "motion-reduce:animate-none"
            )}
            style={{
              background: `linear-gradient(${dir}, transparent, white, transparent)`,
            }}
          />
        </span>
      )}
    </div>
  );
}

export { GlowLine };
export default GlowLine;
