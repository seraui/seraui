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

export const spinnerNames = ["spin", "ring", "dual-ring", "orbit", "dots", "scale-dots", "pulse", "ripple", "bars", "grid", "flip", "clock", "bar", "chase", "gradient"] as const;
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
