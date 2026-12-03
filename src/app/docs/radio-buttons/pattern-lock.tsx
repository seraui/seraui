"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A pattern lock for set and unlock flows. Draw with a mouse, finger or pen.
// Dots are numbered 0..n*n-1 from the top left.

export type PatternLockProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  /** "set" saves a new pattern; "unlock" compares against `pattern`. Default "unlock". */
  mode?: "set" | "unlock";
  /** The saved pattern to compare with in unlock mode. */
  pattern?: number[];
  /** Grid size (n x n). Default 3. */
  size?: number;
  /** Minimum dots for a valid pattern. Default 4. */
  minLength?: number;
  /** Called with the drawn pattern in set mode. */
  onSetPattern?: (pattern: number[]) => void;
  /** Called with the result in unlock mode. */
  onUnlock?: (success: boolean) => void;
  /** Milliseconds before a wrong attempt clears itself. Default 1200. */
  resetDelay?: number;
  /** Accessible label. Default "Pattern lock". */
  label?: string;
};

type Status = "idle" | "drawing" | "success" | "error";

const CELL = 100;
const HIT = 34;

function PatternLock({
  mode = "unlock",
  pattern: saved = [],
  size = 3,
  minLength = 4,
  onSetPattern,
  onUnlock,
  resetDelay = 1200,
  label = "Pattern lock",
  className,
  ...props
}: PatternLockProps) {
  const [path, setPath] = React.useState<number[]>([]);
  const [pointer, setPointer] = React.useState<{ x: number; y: number } | null>(null);
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState("");
  const svgRef = React.useRef<SVGSVGElement>(null);
  const timer = React.useRef<number | undefined>(undefined);
  const view = size * CELL;

  const dots = React.useMemo(
    () =>
      Array.from({ length: size * size }, (_, i) => ({
        id: i,
        x: (i % size) * CELL + CELL / 2,
        y: Math.floor(i / size) * CELL + CELL / 2,
      })),
    [size],
  );

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const toSvg = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * view,
      y: ((e.clientY - rect.top) / rect.height) * view,
    };
  };

  const hit = (p: { x: number; y: number }) =>
    dots.find((d) => Math.hypot(d.x - p.x, d.y - p.y) <= HIT);

  const reset = () => {
    window.clearTimeout(timer.current);
    setPath([]);
    setPointer(null);
    setStatus("idle");
    setMessage("");
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const p = toSvg(e);
    const dot = hit(p);
    if (!dot) return;
    reset();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Capture is optional; dragging still works while the pointer stays over the grid.
    }
    setStatus("drawing");
    setPath([dot.id]);
    setPointer(p);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (status !== "drawing") return;
    const p = toSvg(e);
    setPointer(p);
    const dot = hit(p);
    if (dot) setPath((prev) => (prev.includes(dot.id) ? prev : [...prev, dot.id]));
  };

  const finish = () => {
    if (status !== "drawing") return;
    setPointer(null);

    let ok = path.length >= minLength;
    let text = ok ? "" : `Connect at least ${minLength} dots`;

    if (ok && mode === "set") {
      onSetPattern?.(path);
      text = "Pattern saved";
    } else if (ok) {
      ok = saved.length === path.length && path.every((d, i) => d === saved[i]);
      text = ok ? "Unlocked" : "Wrong pattern";
      onUnlock?.(ok);
    }

    setMessage(text);
    setStatus(ok ? "success" : "error");
    if (!ok) timer.current = window.setTimeout(reset, resetDelay);
  };

  const color =
    status === "error" ? "stroke-destructive" : status === "success" ? "stroke-emerald-500" : "stroke-primary";
  const fill =
    status === "error" ? "fill-destructive" : status === "success" ? "fill-emerald-500" : "fill-primary";

  const points = path.map((id) => dots[id]);
  const linePoints = [...points, ...(pointer && status === "drawing" ? [pointer] : [])]
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

  const idle =
    mode === "set" ? "Draw a pattern to save" : "Draw your pattern to unlock";

  return (
    <div data-slot="pattern-lock" className={cn("flex w-full max-w-[320px] flex-col items-center gap-3", className)} {...props}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${view} ${view}`}
        role="img"
        aria-label={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finish}
        onPointerCancel={finish}
        className="aspect-square w-full touch-none select-none"
      >
        {linePoints && path.length > 0 && (
          <polyline
            points={linePoints}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("opacity-70 transition-colors", color)}
          />
        )}
        {dots.map((d) => {
          const order = path.indexOf(d.id);
          const active = order !== -1;
          return (
            <g key={d.id}>
              <circle
                cx={d.x}
                cy={d.y}
                r={26}
                strokeWidth="3"
                className={cn(
                  "origin-center [transform-box:fill-box] transition-[transform,fill,stroke] duration-150",
                  active ? cn(fill, color, "scale-110") : "fill-muted stroke-border",
                )}
              />
              {active && (
                <text
                  x={d.x}
                  y={d.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-primary-foreground pointer-events-none text-[22px] font-semibold"
                >
                  {order + 1}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <p
        role="status"
        className={cn(
          "h-5 text-sm",
          status === "error" ? "text-destructive" : "text-muted-foreground",
        )}
      >
        {message || idle}
      </p>

      <button
        type="button"
        onClick={reset}
        disabled={status === "idle" && path.length === 0}
        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 cursor-pointer rounded-md px-2 py-1 text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-40"
      >
        Reset
      </button>
    </div>
  );
}

export { PatternLock };
export default PatternLock;
