"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ThreeDCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** Tilt in degrees at the edge of the card. */
  maxRotation?: number;
  /** Strength of the light that follows the pointer, 0 to 1. */
  glowOpacity?: number;
  /** Color of that light. */
  glowColor?: string;
  /** Blur of the shadow under the card, in px. */
  shadowBlur?: number;
  /** How far, in px, a `ThreeDCardLayer` with depth 1 floats above the card. */
  parallaxOffset?: number;
  /** How long the card takes to settle back, for example `0.6s`. */
  transitionDuration?: string;
  /** Image that fades in behind the content on hover. */
  backgroundImage?: string | null;
  /** Scale of the card while the pointer is on it. */
  hoverScale?: number;
  /** Perspective distance in px. Smaller is more dramatic. */
  perspective?: number;
  /** Tilt away from the pointer instead of towards it. */
  reverse?: boolean;
  enableGlow?: boolean;
  enableShadow?: boolean;
  enableParallax?: boolean;
  /** Turn all motion off. */
  disabled?: boolean;
}

export function ThreeDCard({
  children,
  className,
  maxRotation = 10,
  glowOpacity = 0.2,
  glowColor = "#ffffff",
  shadowBlur = 30,
  parallaxOffset = 40,
  transitionDuration = "0.6s",
  backgroundImage = null,
  hoverScale = 1.02,
  perspective = 1000,
  reverse = false,
  enableGlow = true,
  enableShadow = true,
  enableParallax = true,
  disabled = false,
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerCancel,
  ...props
}: ThreeDCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);

  const setVars = (vars: Record<string, string>) => {
    const el = cardRef.current;
    if (!el) return;
    for (const k in vars) el.style.setProperty(k, vars[k]);
  };

  const reset = () =>
    setVars({ "--rx": "0deg", "--ry": "0deg", "--gx": "50%", "--gy": "50%", "--sx": "0px", "--sy": "20px" });

  const reduced = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = cardRef.current;
    if (!el || disabled || reduced()) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    const dir = reverse ? -1 : 1;
    const rx = (0.5 - py) * 2 * maxRotation * dir;
    const ry = (px - 0.5) * 2 * maxRotation * dir;
    setVars({
      "--rx": `${rx.toFixed(2)}deg`,
      "--ry": `${ry.toFixed(2)}deg`,
      "--gx": `${(px * 100).toFixed(1)}%`,
      "--gy": `${(py * 100).toFixed(1)}%`,
      "--sx": `${(-ry * 0.8).toFixed(1)}px`,
      "--sy": `${(20 + rx * 0.6).toFixed(1)}px`,
    });
  };

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(e);
    if (!disabled && !reduced()) setActive(true);
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointercancel") onPointerCancel?.(e);
    else onPointerLeave?.(e);
    setActive(false);
    reset();
  };

  const ease = "cubic-bezier(0.23, 1, 0.32, 1)";
  const duration = active ? "0.12s" : transitionDuration;

  return (
    <div
      data-slot="threed-card"
      data-active={active}
      className={cn("relative", className)}
      style={{ perspective: `${perspective}px`, ...style }}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      {...props}
    >
      <div
        ref={cardRef}
        className="relative h-full w-full rounded-2xl [transform-style:preserve-3d]"
        style={
          {
            "--rx": "0deg",
            "--ry": "0deg",
            "--gx": "50%",
            "--gy": "50%",
            "--sx": "0px",
            "--sy": "20px",
            "--pz": enableParallax ? `${parallaxOffset}px` : "0px",
            transform: `rotateX(var(--rx)) rotateY(var(--ry)) scale(${active ? hoverScale : 1})`,
            transition: `transform ${duration} ${ease}`,
          } as React.CSSProperties
        }
      >
        {/* base: background, border, shadow, glow. Clipped to the rounded shape. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border bg-card"
          style={{
            boxShadow: enableShadow
              ? `var(--sx) var(--sy) ${shadowBlur}px color-mix(in oklab, var(--foreground) ${active ? 28 : 16}%, transparent)`
              : "none",
            transition: `box-shadow ${duration} ${ease}`,
          }}
        >
          {backgroundImage && (
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-500 motion-reduce:transition-none"
              style={{ backgroundImage: `url(${backgroundImage})`, opacity: active ? 1 : 0 }}
            />
          )}
          {enableGlow && (
            <div
              className="absolute inset-0 mix-blend-overlay transition-opacity duration-500 motion-reduce:transition-none"
              style={{
                opacity: active ? 1 : 0,
                background: `radial-gradient(circle at var(--gx) var(--gy), color-mix(in oklab, ${glowColor} ${Math.round(glowOpacity * 100 * 2)}%, transparent), transparent 65%)`,
              }}
            />
          )}
        </div>
        <div className="relative [transform-style:preserve-3d]">{children}</div>
      </div>
    </div>
  );
}

export interface ThreeDCardLayerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How high the layer floats, as a multiple of the card's `parallaxOffset`. Default 1. */
  depth?: number;
}

/** A part of the card content that floats above it while the card tilts. */
export function ThreeDCardLayer({ depth = 1, className, style, ...props }: ThreeDCardLayerProps) {
  return (
    <div
      data-slot="threed-card-layer"
      className={cn("[transform-style:preserve-3d]", className)}
      style={{ transform: `translateZ(calc(var(--pz, 0px) * ${depth}))`, ...style }}
      {...props}
    />
  );
}

export default ThreeDCard;
