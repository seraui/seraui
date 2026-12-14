"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A heart toggle button with a pop and burst animation. Uses aria-pressed, so
// it reads as a toggle button to assistive tech.

export type LoveReactProps = Omit<React.ComponentProps<"button">, "onChange" | "color"> & {
  /** Controlled pressed state. */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Heart color. Any CSS color. Default rgb(255 91 137). */
  color?: string;
  /** Size in pixels. Default 50. */
  size?: number;
};

const heartPath =
  "M17.5,1.917a6.4,6.4,0,0,0-5.5,3.3,6.4,6.4,0,0,0-5.5-3.3A6.8,6.8,0,0,0,0,8.967c0,4.547,4.786,9.513,8.8,12.88a4.974,4.974,0,0,0,6.4,0C19.214,18.48,24,13.514,24,8.967A6.8,6.8,0,0,0,17.5,1.917Z";

function LoveReact({
  pressed,
  defaultPressed = false,
  onPressedChange,
  color = "rgb(255 91 137)",
  size = 50,
  className,
  style,
  onClick,
  ...props
}: LoveReactProps) {
  const [internal, setInternal] = React.useState(defaultPressed);
  const [animating, setAnimating] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const isOn = pressed ?? internal;

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      data-slot="love-react"
      aria-pressed={isOn}
      aria-label={props["aria-label"] ?? (isOn ? "Unlike" : "Like")}
      onClick={(e) => {
        onClick?.(e);
        const next = !isOn;
        setInternal(next);
        onPressedChange?.(next);
        setAnimating(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setAnimating(false), 500);
      }}
      style={{ width: size, height: size, "--heart-color": color, ...style } as React.CSSProperties}
      className={cn(
        "group focus-visible:ring-ring/50 relative flex cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-[3px]",
        className,
      )}
      {...props}
    >
      <svg
        viewBox="-2 -1 28 26"
        aria-hidden
        className={cn(
          "size-full overflow-visible transition-transform duration-150 ease-out [@media(hover:hover)]:group-hover:scale-110 group-active:scale-90 motion-reduce:transition-none",
          isOn ? "fill-(--heart-color) stroke-(--heart-color)" : "fill-transparent stroke-(--heart-color)",
          "stroke-2",
        )}
      >
        {/* Pop runs on the path so it never fights the svg hover/press transform. */}
        <path
          d={heartPath}
          className={cn(
            "origin-center [transform-box:fill-box]",
            animating && (isOn ? "animate-heart-pop" : "animate-heart-unpop"),
            "motion-reduce:animate-none",
          )}
        />
      </svg>

      {isOn && animating && (
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="animate-heart-burst pointer-events-none absolute size-[200%] fill-transparent stroke-(--heart-color) stroke-2 motion-reduce:hidden"
        >
          <path d="M10 50h20M70 50h20M50 10v20M50 70v20M20 20l15 15M65 65l15 15M20 80l15-15M65 35l15-15" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}

export { LoveReact };
export default LoveReact;
