"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const spotlightHues = {
  blue: 220,
  purple: 270,
  green: 150,
  red: 5,
  orange: 30,
} as const;

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A preset name, or any CSS colour such as "#22d3ee". */
  color?: keyof typeof spotlightHues | (string & {});
  /** Size of the light, in px. */
  size?: number;
  /** Light up the inside of the card. */
  spotlight?: boolean;
  /** Light up the border. */
  border?: boolean;
  /** Show a dot grid that only appears under the light. */
  reveal?: boolean;
  /** Thickness of the lit border, in px. */
  borderWidth?: number;
  /** Corner radius, in px. */
  radius?: number;
  /** Turn the effect off. */
  disabled?: boolean;
}

function toColor(color: string) {
  return color in spotlightHues
    ? `hsl(${spotlightHues[color as keyof typeof spotlightHues]} 95% 62%)`
    : color;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

export function SpotlightCard({
  children,
  className,
  color = "blue",
  size = 260,
  spotlight = true,
  border = true,
  reveal = false,
  borderWidth = 1.5,
  radius = 16,
  disabled = false,
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerCancel,
  onFocus,
  onBlur,
  ...props
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);
  const on = active && !disabled;
  const c = toColor(color);
  const at = `${size}px circle at var(--sx) var(--sy)`;

  const setPos = (x: number, y: number) => {
    overlayRef.current?.style.setProperty("--sx", `${x}px`);
    overlayRef.current?.style.setProperty("--sy", `${y}px`);
  };

  const fade =
    "absolute inset-0 pointer-events-none transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]";

  return (
    <div
      ref={ref}
      data-slot="spotlight-card"
      data-active={on}
      className={cn(
        "relative overflow-hidden border bg-card text-card-foreground shadow-sm",
        className
      )}
      style={{ borderRadius: radius, ...style }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (prefersReducedMotion()) return;
        const r = ref.current?.getBoundingClientRect();
        if (r) setPos(e.clientX - r.left, e.clientY - r.top);
      }}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (prefersReducedMotion()) {
          const r = ref.current?.getBoundingClientRect();
          if (r) setPos(r.width / 2, r.height / 2);
        }
        setActive(true);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setActive(false);
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        setActive(false);
      }}
      onFocus={(e) => {
        onFocus?.(e);
        if (e.target.matches(":focus-visible")) {
          const r = ref.current?.getBoundingClientRect();
          if (r) setPos(r.width / 2, r.height / 2);
          setActive(true);
        }
      }}
      onBlur={(e) => {
        onBlur?.(e);
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setActive(false);
      }}
      {...props}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ "--sx": "-999px", "--sy": "-999px" } as React.CSSProperties}
      >
        {spotlight && (
          <div
            className={fade}
            style={{
              opacity: on ? 1 : 0,
              background: `radial-gradient(${at}, color-mix(in oklab, ${c} 16%, transparent), transparent 70%)`,
            }}
          />
        )}
        {reveal && (
          <div
            className={cn(fade, "text-foreground/40")}
            style={{
              opacity: on ? 1 : 0,
              backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
              backgroundSize: "16px 16px",
              maskImage: `radial-gradient(${size * 0.8}px circle at var(--sx) var(--sy), #000, transparent)`,
              WebkitMaskImage: `radial-gradient(${size * 0.8}px circle at var(--sx) var(--sy), #000, transparent)`,
            }}
          />
        )}
        {border && (
          <div
            className={fade}
            style={{
              opacity: on ? 1 : 0,
              borderRadius: radius,
              padding: borderWidth,
              background: `radial-gradient(${at}, ${c}, transparent 70%)`,
              mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              maskComposite: "exclude",
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
            }}
          />
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export default SpotlightCard;
