"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A volume slider on a native range input: keyboard, touch and screen reader
// support come from the browser. The icon reflects the level.

export type VolumeSliderProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "size"
> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Accessible label. Default "Volume". */
  label?: string;
  /** Show the percentage next to the slider. Default true. */
  showValue?: boolean;
};

function Icon({ level }: { level: "mute" | "low" | "high" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-5 shrink-0">
      <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
      {level === "mute" && <path d="m22 9-6 6m0-6 6 6" />}
      {level !== "mute" && <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />}
      {level === "high" && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
    </svg>
  );
}

function VolumeSlider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Volume",
  showValue = true,
  className,
  ...props
}: VolumeSliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;
  const percent = ((current - min) / (max - min)) * 100;
  const level = current <= min ? "mute" : percent < 50 ? "low" : "high";

  return (
    <div data-slot="volume-slider" className={cn("text-foreground flex w-full max-w-sm items-center gap-3", className)}>
      <Icon level={level} />
      <div className="relative h-5 flex-1">
        <span
          aria-hidden
          className="bg-muted absolute top-1/2 right-0 left-0 h-2 -translate-y-1/2 overflow-hidden rounded-full"
        >
          <span className="bg-primary block h-full rounded-full" style={{ width: `${percent}%` }} />
        </span>
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={current}
          onChange={(e) => {
            const next = Number(e.target.value);
            setInternal(next);
            onValueChange?.(next);
          }}
          className={cn(
            "absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent outline-none",
            "[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110",
            "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:shadow",
            "focus-visible:[&::-webkit-slider-thumb]:ring-[3px] focus-visible:[&::-webkit-slider-thumb]:ring-ring/50",
          )}
          {...props}
        />
      </div>
      {showValue && <span className="text-muted-foreground w-10 text-right text-sm tabular-nums">{current}%</span>}
    </div>
  );
}

export { VolumeSlider };
export default VolumeSlider;
