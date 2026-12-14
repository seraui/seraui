"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FuzzyTextProps
  extends Omit<React.CanvasHTMLAttributes<HTMLCanvasElement>, "children"> {
  text: string;
  /** Font size in pixels. The canvas shrinks to fit narrow containers. */
  fontSize?: number;
  fontWeight?: number | string;
  /** Defaults to the font of the surrounding element. */
  fontFamily?: string;
  /** Any CSS color. Defaults to the current text color, so it follows light and dark mode. */
  color?: string;
  /** Horizontal shake in pixels while idle. */
  baseIntensity?: number;
  /** Horizontal shake in pixels while hovered or focused. */
  hoverIntensity?: number;
  /** Maximum redraws per second. */
  fps?: number;
  /** Raise the shake on hover and focus. */
  interactive?: boolean;
}

function FuzzyText({
  text,
  fontSize = 96,
  fontWeight = 800,
  fontFamily,
  color,
  baseIntensity = 4,
  hoverIntensity = 18,
  fps = 30,
  interactive = true,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: FuzzyTextProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const target = React.useRef(baseIntensity);
  const [themeKey, setThemeKey] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);

  // Follow live changes to the reduced-motion preference.
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Redraw when the theme class on <html> changes, so the color stays in sync.
  React.useEffect(() => {
    const observer = new MutationObserver(() => setThemeKey((k) => k + 1));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    target.current = baseIntensity;
  }, [baseIntensity]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const computed = getComputedStyle(canvas);
    const family = fontFamily ?? computed.fontFamily;
    const fill = color ?? computed.color;
    const font = `${fontWeight} ${fontSize * dpr}px ${family}`;

    let cancelled = false;
    let raf = 0;
    let inView = true;
    let current = baseIntensity;
    let last = 0;
    let observer: IntersectionObserver | undefined;

    const start = async () => {
      await document.fonts.ready;
      if (cancelled) return;

      const probe = document.createElement("canvas").getContext("2d");
      if (!probe) return;
      probe.font = font;
      const metrics = probe.measureText(text);
      const padX = Math.ceil(hoverIntensity * dpr) + 4;
      const padY = Math.ceil(fontSize * dpr * 0.2);
      const width = Math.ceil(metrics.width) + padX * 2;
      const ascent = Math.ceil(metrics.actualBoundingBoxAscent);
      const descent = Math.ceil(metrics.actualBoundingBoxDescent);
      const height = ascent + descent + padY * 2;

      canvas.width = width;
      canvas.height = height;
      canvas.style.aspectRatio = `${width} / ${height}`;
      canvas.style.width = `${width / dpr}px`;

      const source = document.createElement("canvas");
      source.width = width;
      source.height = height;
      const sctx = source.getContext("2d");
      if (!sctx) return;
      sctx.font = font;
      sctx.fillStyle = fill;
      sctx.textBaseline = "alphabetic";
      sctx.fillText(text, padX, padY + ascent);

      const draw = (intensity: number) => {
        ctx.clearRect(0, 0, width, height);
        if (intensity <= 0.01) {
          ctx.drawImage(source, 0, 0);
          return;
        }
        // Shift each pixel row by a random amount.
        for (let y = 0; y < height; y++) {
          const offset = Math.round((Math.random() - 0.5) * intensity * dpr);
          ctx.drawImage(source, 0, y, width, 1, offset, y, width, 1);
        }
      };

      if (reduced) {
        draw(0);
        return;
      }

      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      observer.observe(canvas);

      const frame = (time: number) => {
        raf = requestAnimationFrame(frame);
        if (!inView || time - last < 1000 / fps) return;
        last = time;
        current += (target.current - current) * 0.25;
        draw(current);
      };
      raf = requestAnimationFrame(frame);
    };

    start();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [text, fontSize, fontWeight, fontFamily, color, baseIntensity, hoverIntensity, fps, themeKey, reduced]);

  const raise = () => {
    if (interactive) target.current = hoverIntensity;
  };
  const settle = () => {
    target.current = baseIntensity;
  };

  return (
    <canvas
      ref={canvasRef}
      data-slot="fuzzy-text"
      role="img"
      aria-label={text}
      tabIndex={interactive ? 0 : undefined}
      className={cn(
        "block h-auto max-w-full text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
      {...props}
      onPointerEnter={(e) => {
        raise();
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        settle();
        onPointerLeave?.(e);
      }}
      onFocus={(e) => {
        raise();
        onFocus?.(e);
      }}
      onBlur={(e) => {
        settle();
        onBlur?.(e);
      }}
    />
  );
}

export { FuzzyText };
export default FuzzyText;
