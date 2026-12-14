"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const DEFAULT_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*()-_{}[]:;<>,.?/";

type Rgb = [number, number, number];

interface Cell {
  char: string;
  from: Rgb;
  to: Rgb;
  progress: number;
}

export interface LetterGlitchProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Any CSS colors the letters fade between. Theme variables are not supported here. */
  colors?: string[];
  /** Milliseconds between batches of changes. Lower is faster. */
  speed?: number;
  /** Fade between colors instead of switching. */
  smooth?: boolean;
  /** Characters to draw. */
  characters?: string;
  /** Font size in pixels. */
  fontSize?: number;
  /** Fade the edges into the background color. */
  outerVignette?: boolean;
  /** Darken the middle so content on top is easier to read. */
  centerVignette?: boolean;
  /** Background and vignette color. */
  background?: string;
}

// Turn any CSS color (hex, rgb, hsl, named) into [r, g, b] by letting the browser draw it.
function parseColor(color: string): Rgb {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [255, 255, 255];
  ctx.fillStyle = "#000";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

function LetterGlitch({
  colors = ["#2b4539", "#61dca3", "#61b3dc"],
  speed = 50,
  smooth = true,
  characters = DEFAULT_CHARACTERS,
  fontSize = 16,
  outerVignette = true,
  centerVignette = false,
  background = "#000",
  className,
  style,
  children,
  ...props
}: LetterGlitchProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const colorKey = colors.join("|");

  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrapper || !canvas || !ctx) return;

    const palette = colorKey.split("|").map(parseColor);
    const pool = Array.from(characters);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cellW = fontSize * 0.62;
    const cellH = fontSize * 1.25;
    const pick = () => palette[Math.floor(Math.random() * palette.length)];
    const randomChar = () => pool[Math.floor(Math.random() * pool.length)];

    let cells: Cell[] = [];
    let cols = 0;
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let prev = 0;
    let inView = true;
    const FADE_MS = 320;

    const running = () => !motionQuery.matches && inView && !document.hidden && cells.length > 0;
    const sync = () => {
      if (running()) {
        if (!raf) {
          prev = 0;
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const rgb = (c: Rgb) => `rgb(${c[0]},${c[1]},${c[2]})`;
    const mix = (cell: Cell): Rgb => [
      Math.round(cell.from[0] + (cell.to[0] - cell.from[0]) * cell.progress),
      Math.round(cell.from[1] + (cell.to[1] - cell.from[1]) * cell.progress),
      Math.round(cell.from[2] + (cell.to[2] - cell.from[2]) * cell.progress),
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      cells.forEach((cell, i) => {
        ctx.fillStyle = rgb(mix(cell));
        ctx.fillText(cell.char, (i % cols) * cellW, Math.floor(i / cols) * cellH);
      });
    };

    const setup = (w: number, h: number) => {
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fontSize}px monospace`;
      ctx.textBaseline = "top";
      cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);
      cells = Array.from({ length: cols * rows }, () => {
        const c = pick();
        return { char: randomChar(), from: c, to: c, progress: 1 };
      });
      draw();
    };

    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      const dt = prev ? Math.min(time - prev, 100) : 16;
      prev = time;
      let changed = false;
      if (time - last > speed) {
        last = time;
        const batch = Math.max(1, Math.floor(cells.length * 0.05));
        for (let n = 0; n < batch; n++) {
          const cell = cells[Math.floor(Math.random() * cells.length)];
          cell.char = randomChar();
          const next = pick();
          if (smooth) {
            cell.from = mix(cell);
            cell.to = next;
            cell.progress = 0;
          } else {
            cell.from = cell.to = next;
            cell.progress = 1;
          }
        }
        changed = true;
      }
      if (smooth) {
        for (const cell of cells) {
          if (cell.progress < 1) {
            cell.progress = Math.min(cell.progress + dt / FADE_MS, 1);
            changed = true;
          }
        }
      }
      if (changed) draw();
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (w > 0 && h > 0) {
        setup(w, h);
        sync();
      }
    });
    resize.observe(wrapper);

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    visibility.observe(wrapper);

    // Reduced motion: one still frame is drawn by setup() and the loop never runs.
    motionQuery.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(raf);
      motionQuery.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [colorKey, speed, smooth, characters, fontSize]);

  return (
    <div
      ref={wrapperRef}
      data-slot="letter-glitch"
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ backgroundColor: background, ...style }}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block" />
      {outerVignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: `radial-gradient(circle, transparent 60%, ${background} 100%)` }}
        />
      )}
      {centerVignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: `radial-gradient(circle, color-mix(in srgb, ${background} 80%, transparent) 0%, transparent 60%)` }}
        />
      )}
      {children && <div className="relative z-10 flex h-full w-full items-center justify-center">{children}</div>}
    </div>
  );
}

export { LetterGlitch };
export default LetterGlitch;
