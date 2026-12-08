"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Every spinner is drawn in `em`, so the size comes from the font size of the  */
/* root, and the colour from `currentColor`. Under reduced motion the movement  */
/* is replaced by a slow fade, so there is still a sign that something loads.  */
/* -------------------------------------------------------------------------- */

export const spinnerVariants = cva("relative inline-flex shrink-0 items-center justify-center align-middle text-primary", {
  variants: {
    size: {
      xs: "text-[12px]",
      sm: "text-[16px]",
      md: "text-[24px]",
      lg: "text-[40px]",
      xl: "text-[56px]",
    },
  },
  defaultVariants: { size: "md" },
});

export const spinnerNames = ["spin", "ring", "dual-ring", "orbit", "dots", "scale-dots", "pulse", "ripple", "bars", "grid", "flip", "clock", "bar", "chase", "gradient", "ring-180", "ring-180-bg", "ring-270", "ring-270-bg", "tail-spin", "dots-bounce", "dots-fade", "dots-move", "dots-rotate", "dots-scale", "dots-scale-middle", "bouncing-dots", "folding-cube", "heart-beat", "hourglass", "gears", "newtons-cradle", "infinity", "flower-spin", "dots-12", "clockwise-fade", "square-chase", "tadpole", "tadpole-spin", "blocks-wave", "blocks-shuffle", "line-wave", "pulsing-beacon", "pulsing-grid", "wifi-signal", "ripple-effect", "bouncing-ball"] as const;
export type SpinnerName = (typeof spinnerNames)[number];

const calm = "motion-reduce:animate-pulse";

const delays = (n: number, step: number, from = 0) => Array.from({ length: n }, (_, i) => `${(from + i * step).toFixed(2)}s`);

function Shape({ variant }: { variant: SpinnerName }) {
  switch (variant) {
    case "spin":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cn("size-[1em] animate-spin", calm)}>
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "ring":
      return <span className={cn("size-[1em] rounded-full border-[0.12em] border-current/20 border-t-current animate-spin", calm)} />;
    case "dual-ring":
      return (
        <span className={cn("relative block size-[1em] animate-spin rounded-full border-[0.11em] border-transparent border-y-current", calm)}>
          <span className="absolute inset-[0.16em] rounded-full border-[0.11em] border-transparent border-x-current opacity-60 [animation:spin_0.8s_linear_infinite_reverse] motion-reduce:animate-none" />
        </span>
      );
    case "orbit":
      return (
        <span className={cn("relative block size-[1em] animate-spin", calm)} style={{ animationTimingFunction: "steps(8)" }}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 45}deg)` }}>
              <span className="absolute left-1/2 top-0 h-[0.26em] w-[0.1em] -translate-x-1/2 rounded-full bg-current" style={{ opacity: 0.15 + (i / 7) * 0.85 }} />
            </span>
          ))}
        </span>
      );
    case "dots":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.15, -0.3).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-bounce", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "scale-dots":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.16, -0.32).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-spinner-scale", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "pulse":
      return <span className={cn("size-[1em] rounded-full bg-current animate-spinner-pulse", calm)} />;
    case "ripple":
      return (
        <span className="relative block size-[1em]">
          {[0, 0.6].map((d) => (
            <span key={d} className={cn("absolute inset-0 rounded-full border-[0.08em] border-current animate-ping [animation-duration:1.4s]", calm)} style={{ animationDelay: `${d}s` }} />
          ))}
          <span className="absolute inset-[0.32em] rounded-full bg-current" />
        </span>
      );
    case "bars":
      return (
        <span className="flex h-[1em] items-center gap-[0.1em]">
          {delays(4, 0.12, -0.5).map((d, i) => (
            <span key={i} className={cn("h-full w-[0.14em] rounded-full bg-current animate-spinner-bars", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "grid":
      return (
        <span className="grid size-[1em] grid-cols-3 gap-[0.08em]">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={cn("rounded-[0.06em] bg-current animate-pulse", calm)} style={{ animationDelay: `${((i % 3) + Math.floor(i / 3)) * 0.12}s` }} />
          ))}
        </span>
      );
    case "flip":
      return <span className={cn("size-[0.7em] rounded-[0.1em] bg-current animate-spinner-flip", calm)} />;
    case "clock":
      return (
        <span className="relative block size-[1em] rounded-full border-[0.1em] border-current">
          <span className={cn("absolute bottom-1/2 left-1/2 h-[0.34em] w-[0.08em] origin-bottom -translate-x-1/2 rounded-full bg-current animate-spin [animation-duration:1s]", calm)} />
          <span className={cn("absolute bottom-1/2 left-1/2 h-[0.24em] w-[0.08em] origin-bottom -translate-x-1/2 rounded-full bg-current animate-spin [animation-duration:6s]", calm)} />
        </span>
      );
    case "chase":
      return (
        <span className="relative block size-[1em]">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 60}deg)` }}>
              <span className={cn("absolute left-1/2 top-0 size-[0.22em] -translate-x-1/2 rounded-full bg-current animate-spinner-scale", calm)} style={{ animationDelay: `${(i * 0.2 - 1.2).toFixed(2)}s` }} />
            </span>
          ))}
        </span>
      );
    case "gradient":
      return (
        <span
          className={cn("size-[1em] rounded-full bg-[conic-gradient(from_0deg,transparent_10%,currentColor)] animate-spin [animation-duration:0.9s]", calm)}
          style={{ mask: "radial-gradient(farthest-side, transparent calc(100% - 0.14em), #000 calc(100% - 0.13em))", WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 0.14em), #000 calc(100% - 0.13em))" }}
        />
      );
    case "ring-180":
    case "ring-180-bg":
    case "ring-270":
    case "ring-270-bg": {
      // An arc of a circle: the dash is 50% or 75% of the circle (pathLength is 100).
      const arc = variant.startsWith("ring-180") ? 50 : 75;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cn("size-[1em] animate-spin [animation-duration:0.8s]", calm)}>
          {variant.endsWith("-bg") && <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />}
          <circle cx="12" cy="12" r="9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${arc} ${100 - arc}`} />
        </svg>
      );
    }
    case "tail-spin":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cn("size-[1em] animate-spin [animation-duration:1.8s]", calm)}>
          <circle cx="12" cy="12" r="9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="animate-spinner-dash motion-reduce:animate-none" />
        </svg>
      );
    case "dots-bounce":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.14, -0.28).map((d, i) => (
            <span key={i} className={cn("size-[0.28em] rounded-full bg-current animate-spinner-hop", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "dots-fade":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.2, -0.4).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-spinner-fade", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "dots-move":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.18, -0.36).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-spinner-move", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "dots-rotate":
      return (
        <span className={cn("relative block size-[1em] animate-spin [animation-duration:1.2s]", calm)}>
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 120}deg)` }}>
              <span className="absolute left-1/2 top-0 size-[0.3em] -translate-x-1/2 rounded-full bg-current" style={{ opacity: 1 - i * 0.3 }} />
            </span>
          ))}
        </span>
      );
    case "dots-scale":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.16, -0.32).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-spinner-soft", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "dots-scale-middle":
      return (
        <span className="flex h-[1em] items-center gap-[0.14em]">
          {delays(3, 0.16, -0.32).map((d, i) => (
            <span key={i} className={cn("rounded-full bg-current animate-spinner-soft", i === 1 ? "size-[0.42em]" : "size-[0.26em]", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "bouncing-dots":
      return (
        <span className="flex h-[1em] items-end gap-[0.14em]">
          {delays(3, 0.15, -0.3).map((d, i) => (
            <span key={i} className={cn("size-[0.3em] origin-bottom rounded-full bg-current animate-spinner-squash", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "folding-cube":
      return (
        <span className="grid size-[0.8em] rotate-45 grid-cols-2">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="relative" style={{ transform: `rotate(${k * 90}deg)` }}>
              <span className={cn("absolute inset-[0.02em] origin-bottom-right bg-current animate-spinner-fold", calm)} style={{ animationDelay: `${(k * 0.3 - 2.4).toFixed(1)}s` }} />
            </span>
          ))}
        </span>
      );
    case "heart-beat":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-[1em] animate-spinner-beat", calm)}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case "hourglass":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn("size-[1em] animate-spinner-hourglass", calm)}>
          <path d="M6 2h12M6 22h12M7 2v4.5L12 12l-5 5.5V22M17 2v4.5L12 12l5 5.5V22" />
          <path d="M9 4h6l-3 5z M9 20h6l-3-4z" fill="currentColor" opacity="0.5" stroke="none" />
        </svg>
      );
    case "gears": {
      // A gear is a ring with teeth. Two gears turn in opposite directions.
      const gear = (cx: number, cy: number, body: number, teeth: number, seconds: number, reverse: boolean) => (
        <g className={cn("animate-spin", calm)} style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>
          <circle cx={cx} cy={cy} r={body} stroke="currentColor" strokeWidth="1.8" fill="none" />
          {Array.from({ length: teeth }, (_, i) => (
            <rect key={i} x={cx - 0.9} y={cy - body - 1.9} width="1.8" height="2.6" rx="0.4" fill="currentColor" transform={`rotate(${(i * 360) / teeth} ${cx} ${cy})`} />
          ))}
        </g>
      );
      return (
        <svg viewBox="0 0 24 24" className="size-[1em]">
          {gear(8.5, 8.5, 4, 8, 3.2, false)}
          {gear(17.2, 17.2, 2.6, 6, 2.4, true)}
        </svg>
      );
    }
    case "newtons-cradle":
      return (
        <span className="flex h-[1em] items-end">
          {[0, 0.375, 0.25].map((d, i) => (
            <span key={i} className={cn("size-[0.3em] rounded-full bg-current animate-spinner-lift", calm)} style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
      );
    case "infinity":
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" className="size-[1.4em]">
          <path pathLength="100" d="M12 12c-2.2-3.2-4-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2 0 3.8-1.3 6-4.5s4-4.5 6-4.5a4.5 4.5 0 0 1 0 9c-2 0-3.8-1.3-6-4.5z" stroke="currentColor" className="opacity-20" />
          <path pathLength="100" strokeDasharray="25 75" d="M12 12c-2.2-3.2-4-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2 0 3.8-1.3 6-4.5s4-4.5 6-4.5a4.5 4.5 0 0 1 0 9c-2 0-3.8-1.3-6-4.5z" stroke="currentColor" className={cn("animate-spinner-trace", calm)} />
        </svg>
      );
    case "flower-spin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-[1em] animate-spin [animation-duration:1.5s]", calm)}>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse key={i} cx="12" cy="6.2" rx="2.4" ry="4.2" transform={`rotate(${i * 60} 12 12)`} opacity={0.3 + i * 0.14} />
          ))}
        </svg>
      );
    case "dots-12":
      return (
        <span className={cn("relative block size-[1em] animate-spin [animation-duration:4s]", calm)}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 30}deg)` }}>
              <span className={cn("absolute left-1/2 top-0 size-[0.16em] -translate-x-1/2 rounded-full bg-current animate-spinner-grow", calm)} style={{ animationDelay: `${(i * 0.1 - 1.2).toFixed(1)}s` }} />
            </span>
          ))}
        </span>
      );
    case "clockwise-fade":
      return (
        <span className={cn("relative block size-[1em] animate-spin [animation-duration:1s]", calm)} style={{ animationTimingFunction: "steps(12)" }}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 30}deg)` }}>
              <span className="absolute left-1/2 top-0 h-[0.26em] w-[0.08em] -translate-x-1/2 rounded-full bg-current" style={{ opacity: 0.12 + (i / 11) * 0.88 }} />
            </span>
          ))}
        </span>
      );
    case "square-chase":
      return (
        <span className="relative block size-[0.9em]">
          {["left-0 top-0", "right-0 top-0", "right-0 bottom-0", "left-0 bottom-0"].map((pos, i) => (
            <span key={i} className={cn("absolute size-[0.3em] rounded-[0.05em] bg-current animate-spinner-soft", pos, calm)} style={{ animationDelay: `${(i * 0.3 - 1.2).toFixed(1)}s` }} />
          ))}
        </span>
      );
    case "tadpole":
    case "tadpole-spin": {
      const slow = variant === "tadpole-spin";
      return (
        <span className={cn("relative block size-[1em] animate-spin", calm)} style={{ animationDuration: slow ? "1.3s" : "0.8s", animationTimingFunction: slow ? "cubic-bezier(0.5, 0, 0.5, 1)" : "linear" }}>
          <span
            className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_20%,currentColor)]"
            style={{ mask: "radial-gradient(farthest-side, transparent calc(100% - 0.16em), #000 calc(100% - 0.15em))", WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 0.16em), #000 calc(100% - 0.15em))" }}
          />
          <span className="absolute left-1/2 top-[-0.02em] size-[0.2em] -translate-x-1/2 rounded-full bg-current" />
        </span>
      );
    }
    case "blocks-wave":
      return (
        <span className="grid size-[1em] grid-cols-3 gap-[0.07em]">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={cn("rounded-[0.04em] bg-current animate-spinner-shrink", calm)} style={{ animationDelay: `${(((i % 3) + Math.floor(i / 3)) * 0.1 - 1.2).toFixed(1)}s` }} />
          ))}
        </span>
      );
    case "blocks-shuffle": {
      const blocks: [string, string, string][] = [["0em", "0em", "0.6em,0.6em"], ["0em", "0.6em", "0.6em,-0.6em"], ["0.6em", "0em", "-0.6em,0.6em"], ["0.6em", "0.6em", "-0.6em,-0.6em"]];
      return (
        <span className="relative block size-[1em]">
          {blocks.map(([left, top, move], i) => (
            <span
              key={i}
              className={cn("absolute size-[0.4em] rounded-[0.06em] bg-current animate-spinner-shuffle", calm)}
              style={{ left, top, animationDelay: `${(i * 0.15 - 1.2).toFixed(2)}s`, ["--move" as string]: move }}
            />
          ))}
        </span>
      );
    }
    case "line-wave":
      return (
        <span className="flex h-[1em] items-center gap-[0.12em]">
          {delays(5, 0.12, -0.6).map((d, i) => (
            <span key={i} className={cn("h-[0.8em] w-[0.14em] rounded-full bg-current animate-spinner-fade", calm)} style={{ animationDelay: d }} />
          ))}
        </span>
      );
    case "pulsing-beacon":
      return (
        <span className="relative block size-[1em]">
          <span className="absolute inset-0 rounded-full bg-current opacity-50 animate-ping motion-reduce:animate-none" />
          <span className="absolute inset-[0.2em] rounded-full bg-current" />
        </span>
      );
    case "pulsing-grid":
      return (
        <span className="grid size-[1em] grid-cols-3 gap-[0.06em]">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={cn("rounded-[0.05em] bg-current animate-spinner-soft", calm)} style={{ animationDelay: `${(((i % 3) + Math.floor(i / 3)) * 0.15 - 1.5).toFixed(2)}s` }} />
          ))}
        </span>
      );
    case "wifi-signal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="size-[1em]">
          {["M8.6 15.4a5 5 0 0 1 6.8 0", "M5.4 12.2a9.5 9.5 0 0 1 13.2 0", "M2.2 9a14 14 0 0 1 19.6 0"].map((d, i) => (
            <path key={i} d={d} className={cn("animate-spinner-fade", calm)} style={{ animationDelay: `${(i * 0.25 - 1.2).toFixed(2)}s` }} />
          ))}
          <circle cx="12" cy="19" r="1.2" fill="currentColor" />
        </svg>
      );
    case "ripple-effect":
      return (
        <span className="relative block size-[1em]">
          <span className="absolute inset-0 rounded-full border-[0.07em] border-current opacity-75 animate-ping motion-reduce:animate-none" />
          <span className="absolute inset-[0.2em] rounded-full border-[0.07em] border-current opacity-50 animate-ping motion-reduce:animate-none" style={{ animationDelay: "0.4s" }} />
          <span className="absolute inset-0 rounded-full border-[0.07em] border-current" />
        </span>
      );
    case "bouncing-ball":
      return (
        <span className="relative block h-[1.2em] w-[1em]">
          <span className={cn("absolute left-1/2 top-0 -ml-[0.2em] size-[0.4em] origin-bottom rounded-full bg-current animate-spinner-ball", calm)} />
          <span className={cn("absolute bottom-0 left-1/2 h-[0.1em] w-[0.6em] -translate-x-1/2 rounded-full bg-current/30 animate-spinner-shadow", calm)} />
        </span>
      );
    case "bar":
      return (
        <span className="block h-[0.16em] w-[4em] overflow-hidden rounded-full bg-current/20">
          <span className={cn("block h-full w-1/3 rounded-full bg-current animate-spinner-indeterminate", calm)} />
        </span>
      );
  }
}

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof spinnerVariants> {
  variant?: SpinnerName;
  /** What is loading, read by screen readers. Use `""` when a nearby text already says it. */
  label?: string;
}

/**
 * A loading indicator. It has `role="status"`, so a screen reader announces the label, and the drawing itself
 * is hidden from it. Set the colour with a text colour class, such as `text-emerald-500`.
 */
export function Spinner({ variant = "spin", size, label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span role="status" data-slot="spinner" data-variant={variant} className={cn(spinnerVariants({ size }), className)} {...props}>
      <span aria-hidden="true" className="inline-flex items-center justify-center">
        <Shape variant={variant} />
      </span>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

/* ----------------------------- LoadingOverlay ------------------------------ */

export interface LoadingOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the overlay. The content under it can no longer be used, by mouse or keyboard. */
  loading: boolean;
  variant?: SpinnerName;
  size?: SpinnerProps["size"];
  /** Text under the spinner. It is also read by screen readers. */
  label?: string;
}

/** Covers its children with a soft layer and a spinner while `loading` is true. */
export function LoadingOverlay({ loading, variant = "spin", size = "lg", label = "Loading", className, children, ...props }: LoadingOverlayProps) {
  return (
    <div data-slot="loading-overlay" aria-busy={loading} className={cn("relative", className)} {...props}>
      <div inert={loading} className={cn("transition-[filter,opacity] duration-300 motion-reduce:transition-none", loading && "pointer-events-none opacity-60 blur-[2px] select-none")}>
        {children}
      </div>
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-[inherit] bg-background/60 backdrop-blur-[1px]">
          <Spinner variant={variant} size={size} label="" />
          <p role="status" className="text-sm font-medium text-muted-foreground">
            {label}
          </p>
        </div>
      )}
    </div>
  );
}

export default Spinner;
