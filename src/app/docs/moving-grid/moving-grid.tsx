"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const dirs = {
  right: [1, 0],
  left: [-1, 0],
  down: [0, 1],
  up: [0, -1],
  "down-right": [1, 1],
  "down-left": [-1, 1],
  "up-right": [1, -1],
  "up-left": [-1, -1],
} as const;

export interface MovingGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Size of one cell, in px. */
  cellSize?: number;
  /** Lines or dots. */
  variant?: "lines" | "dots";
  /** Colour of the lines or dots. Any CSS colour. Defaults to your text colour at low strength. */
  color?: string;
  /** Thickness of a line, or radius of a dot, in px. */
  thickness?: number;
  /** Seconds the grid takes to move by one cell. 0 or less keeps it still. */
  duration?: number;
  /** Which way the grid moves. */
  direction?: keyof typeof dirs;
  /** How far the grid follows the pointer, in px. 0 turns it off. */
  parallax?: number;
  /** Colour of a soft light in the middle. `null` for none. */
  glow?: string | null;
  /** Fade the grid out towards the edges. */
  fade?: boolean;
}

export function MovingGrid({
  cellSize = 40,
  variant = "lines",
  color = "color-mix(in oklab, currentColor 14%, transparent)",
  thickness = 1,
  duration = 4,
  direction = "down-right",
  parallax = 12,
  glow = "#06b6d4",
  fade = true,
  className,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: MovingGridProps) {
  const boxRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    // Toggle the attribute directly: no React re-render each time the grid enters or leaves the viewport.
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [dx, dy] = dirs[direction];
  const move = duration > 0;

  const image =
    variant === "dots"
      ? `radial-gradient(circle, ${color} ${thickness}px, transparent ${thickness + 0.5}px)`
      : `linear-gradient(to right, ${color} ${thickness}px, transparent ${thickness}px), linear-gradient(to bottom, ${color} ${thickness}px, transparent ${thickness}px)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!parallax) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    e.currentTarget.style.setProperty("--px", `${(-x * parallax).toFixed(1)}px`);
    e.currentTarget.style.setProperty("--py", `${(-y * parallax).toFixed(1)}px`);
  };
  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--px", "0px");
    e.currentTarget.style.setProperty("--py", "0px");
  };

  return (
    <div
      ref={boxRef}
      data-slot="moving-grid"
      className={cn("relative isolate size-full overflow-hidden bg-background text-foreground", className)}
      style={{ "--px": "0px", "--py": "0px", ...style } as React.CSSProperties}
      {...props}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        onMove(e);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        onLeave(e);
      }}
    >
      <style href="sera-moving-grid" precedence="default">{`
@keyframes sera-grid-move{to{transform:translate3d(var(--gx),var(--gy),0)}}
@media (prefers-reduced-motion:reduce){[data-slot="moving-grid"] [data-grid-move]{animation:none!important}[data-slot="moving-grid"] [data-grid-follow]{transform:none!important;transition:none!important}}
[data-slot="moving-grid"][data-paused] [data-grid-move]{animation-play-state:paused!important}
`}</style>

      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[70%] max-w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: `radial-gradient(circle, color-mix(in oklab, ${glow} 28%, transparent), transparent 70%)` }}
        />
      )}

      <div
        aria-hidden="true"
        data-grid-follow=""
        className="pointer-events-none absolute inset-0 -z-10 transition-transform duration-300 ease-out"
        style={{
          transform: "translate3d(var(--px), var(--py), 0)",
          ...(fade && {
            maskImage: "radial-gradient(ellipse at center, #000 35%, transparent 85%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, #000 35%, transparent 85%)",
          }),
        }}
      >
        {/* One cell bigger on every side, so the loop never shows an edge. */}
        <div
          data-grid-move=""
          className="absolute will-change-transform"
          style={{
            inset: -cellSize * 2,
            backgroundImage: image,
            backgroundSize: `${cellSize}px ${cellSize}px`,
            backgroundPosition: variant === "dots" ? `${cellSize / 2}px ${cellSize / 2}px` : "0 0",
            ["--gx" as string]: `${dx * cellSize}px`,
            ["--gy" as string]: `${dy * cellSize}px`,
            animation: move ? `sera-grid-move ${duration}s linear infinite` : undefined,
          }}
        />
      </div>

      {children && <div className="relative z-10 flex size-full items-center justify-center">{children}</div>}
    </div>
  );
}

export default MovingGrid;
