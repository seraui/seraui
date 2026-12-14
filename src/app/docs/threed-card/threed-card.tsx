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

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function ThreeDCard({
  children,
  className,
  maxRotation = 10,
  glowOpacity = 0.2,
  glowColor = "#ffffff",
  shadowBlur = 30,
  parallaxOffset = 40,
  transitionDuration = "0.25s",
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
  const shadowRef = React.useRef<HTMLDivElement>(null);
  const glowRef = React.useRef<HTMLDivElement>(null);
  const rafRef = React.useRef<number | null>(null);
  const [active, setActive] = React.useState(false);
  const prefersReduced = useReducedMotion();
  const isActive = active && !disabled && !prefersReduced;

  const cancelFrame = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelFrame, [cancelFrame]);

  const reset = React.useCallback(() => {
    cancelFrame();
    if (cardRef.current) {
      cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (shadowRef.current) {
      shadowRef.current.style.transform = "translate3d(0px, 20px, 0)";
    }
    if (glowRef.current) {
      glowRef.current.style.setProperty("--gx", "50%");
      glowRef.current.style.setProperty("--gy", "50%");
    }
  }, [cancelFrame]);

  React.useEffect(() => {
    if (disabled || prefersReduced) {
      setActive(false);
      reset();
    }
  }, [disabled, prefersReduced, reset]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (disabled || prefersReduced || e.pointerType === "touch") return;
    const { clientX, clientY } = e;
    cancelFrame();
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
      const py = Math.min(Math.max((clientY - r.top) / r.height, 0), 1);
      const dir = reverse ? -1 : 1;
      const rx = (0.5 - py) * 2 * maxRotation * dir;
      const ry = (px - 0.5) * 2 * maxRotation * dir;

      el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${hoverScale})`;
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate3d(${(-ry * 0.8).toFixed(1)}px, ${(20 + rx * 0.6).toFixed(1)}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        glowRef.current.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      }
    });
  };

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(e);
    if (!disabled && !prefersReduced && e.pointerType !== "touch") {
      setActive(true);
    }
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointercancel") onPointerCancel?.(e);
    else onPointerLeave?.(e);
    setActive(false);
    reset();
  };

  const duration = isActive ? "0.12s" : transitionDuration;
  const glowMixPercent = Math.min(Math.max(Math.round(glowOpacity * 200), 0), 100);
  const parallaxDistance = enableParallax && !disabled && !prefersReduced ? `${parallaxOffset}px` : "0px";

  return (
    <div
      data-slot="threed-card"
      data-active={isActive}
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
            "--pz": parallaxDistance,
            transform: `rotateX(0deg) rotateY(0deg) scale(${isActive ? hoverScale : 1})`,
            transition: prefersReduced ? "none" : `transform ${duration} ${EASE_OUT}`,
          } as React.CSSProperties
        }
      >
        {enableShadow && (
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              boxShadow: `0 0 ${shadowBlur}px color-mix(in oklab, var(--foreground) 28%, transparent)`,
              opacity: isActive ? 1 : 0.57,
              transform: "translate3d(0px, 20px, 0)",
              transition: prefersReduced
                ? "none"
                : `transform ${duration} ${EASE_OUT}, opacity ${duration} ${EASE_OUT}`,
            }}
          />
        )}
        {/* base: background, border, glow. Clipped to the rounded shape. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border bg-card"
        >
          {backgroundImage && (
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ backgroundImage: `url(${backgroundImage})`, opacity: isActive ? 1 : 0 }}
            />
          )}
          {enableGlow && (
            <div
              ref={glowRef}
              className="absolute inset-0 mix-blend-overlay transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={
                {
                  "--gx": "50%",
                  "--gy": "50%",
                  opacity: isActive ? 1 : 0,
                  background: `radial-gradient(circle at var(--gx) var(--gy), color-mix(in oklab, ${glowColor} ${glowMixPercent}%, transparent), transparent 65%)`,
                } as React.CSSProperties
              }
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
