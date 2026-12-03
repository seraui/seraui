"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const variantClasses = {
  default: "bg-primary",
  gradient: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-rose-500",
} as const;

const sizeClasses = {
  sm: "h-1",
  md: "h-2",
  lg: "h-4",
} as const;

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current value. Pass `null` for an indeterminate bar. */
  value?: number | null;
  max?: number;
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
  /** Text shown above the bar, left side. */
  label?: React.ReactNode;
  /** Show the percentage above the bar, right side. */
  showValue?: boolean;
  /** Diagonal stripes on the fill. */
  striped?: boolean;
  /** Move the stripes. Only applies when `striped` is set. */
  animateStripes?: boolean;
  /** Transition width changes. */
  animated?: boolean;
}

function Progress({
  className,
  value = 0,
  max = 100,
  variant = "default",
  size = "md",
  label,
  showValue = false,
  striped = false,
  animateStripes = true,
  animated = true,
  ...props
}: ProgressProps) {
  const indeterminate = value === null;
  const safeMax = max > 0 ? max : 100;
  const percentage = indeterminate
    ? 0
    : Math.min(Math.max(0, ((value ?? 0) / safeMax) * 100), 100);

  return (
    <div data-slot="progress" className={cn("w-full space-y-1.5", className)}>
      {(label || (showValue && !indeterminate)) && (
        <div className="flex items-center justify-between gap-2 text-xs font-medium">
          <span className="text-foreground">{label}</span>
          {showValue && !indeterminate && (
            <span className="tabular-nums text-muted-foreground">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={indeterminate ? undefined : Math.round(value ?? 0)}
        aria-valuetext={indeterminate ? "Loading" : undefined}
        aria-label={typeof label === "string" ? label : props["aria-label"]}
        data-slot="progress-track"
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-secondary",
          sizeClasses[size]
        )}
        {...props}
      >
        <div
          data-slot="progress-fill"
          className={cn(
            "h-full rounded-full",
            variantClasses[variant],
            indeterminate
              ? "w-2/5 animate-progress-indeterminate motion-reduce:animate-none"
              : animated && "transition-[width] duration-500 ease-out motion-reduce:transition-none",
            striped &&
              "bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgb(255_255_255/0.25)_25%,transparent_25%,transparent_50%,rgb(255_255_255/0.25)_50%,rgb(255_255_255/0.25)_75%,transparent_75%)]",
            striped && animateStripes && "animate-progress-stripes motion-reduce:animate-none"
          )}
          style={indeterminate ? undefined : { width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export { Progress };
export default Progress;
