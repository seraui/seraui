"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const magicColors = ["#9e7aff", "#38bdf8", "#ff5c5c", "#fe8bbb"];

export interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Size of the glowing border light, in px. */
  gradientSize?: number;
  /** Colours of the border light, from the centre outwards. Any CSS colour works. */
  colors?: string[];
  /** Also light up the inside of the card around the pointer. */
  spotlight?: boolean;
  /** Strength of that inner light, 0 to 1. */
  spotlightOpacity?: number;
  /** Turn the effect off. */
  disabled?: boolean;
}

export function MagicCard({
  children,
  className,
  gradientSize = 350,
  colors = magicColors,
  spotlight = true,
  spotlightOpacity = 0.1,
  disabled = false,
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: MagicCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);
  const on = active && !disabled;

  const setPos = (x: number, y: number) => {
    ref.current?.style.setProperty("--mx", `${x}px`);
    ref.current?.style.setProperty("--my", `${y}px`);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos(e.clientX - r.left, e.clientY - r.top);
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    onFocus?.(e);
    // keyboard users get the light in the middle of the card
    if (e.target.matches(":focus-visible")) {
      const r = ref.current?.getBoundingClientRect();
      if (r) setPos(r.width / 2, r.height / 2);
      setActive(true);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    onBlur?.(e);
    if (!ref.current?.contains(e.relatedTarget as Node | null)) setActive(false);
  };

  const palette = colors.length ? colors : magicColors;
  const stops = palette.join(", ");

  return (
    <div
      ref={ref}
      data-slot="magic-card"
      data-active={on}
      className={cn("relative rounded-3xl bg-border p-px", className)}
      style={{ "--mx": "-999px", "--my": "-999px", ...style } as React.CSSProperties}
      onPointerMove={handleMove}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        setActive(true);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setActive(false);
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...props}
    >
      {/* the glowing border: shows through the 1px gap around the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 motion-reduce:transition-none"
        style={{
          opacity: on ? 1 : 0,
          background: `radial-gradient(${gradientSize}px circle at var(--mx) var(--my), ${stops}, transparent 80%)`,
        }}
      />
      <div className="relative isolate overflow-hidden rounded-[inherit] bg-card text-card-foreground">
        {spotlight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none"
            style={{
              opacity: on ? 1 : 0,
              background: `radial-gradient(${gradientSize}px circle at var(--mx) var(--my), color-mix(in oklab, ${palette[0]} ${Math.round(Math.min(1, Math.max(0, spotlightOpacity)) * 100)}%, transparent), transparent 70%)`,
            }}
          />
        )}
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

/** The old name of `MagicCard`. */
export const MagicContainer = MagicCard;

export default MagicCard;
