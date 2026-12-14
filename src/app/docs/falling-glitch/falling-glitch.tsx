"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const glitchColors = ["#ff7cce", "#7cf0ff", "#fcf07c", "#8e44ad", "#3498db"];

export interface FallingGlitchProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Colours of the characters. Any CSS colours. */
  colors?: string[];
  /** The characters that are drawn. */
  characters?: string;
  /** Size of a character, in px. */
  fontSize?: number;
  /** Background colour. Use `null` for a see-through background. */
  background?: string | null;
  /** How fast the characters fall, in px per 1/60 second. */
  fallSpeed?: number;
  /** How often characters change, in ms. */
  glitchSpeed?: number;
  /** Share of the characters that change each time, 0 to 1. */
  glitchIntensity?: number;
  /** Fade the edges into the background. */
  vignette?: boolean;
  /** Stop the animation. */
  paused?: boolean;
}

type Cell = { char: string; x: number; y: number; color: string };

export function FallingGlitch({
  colors = glitchColors,
  characters = '.:*+=#%@",',
  fontSize = 14,
  background = "#080a12",
  fallSpeed = 0.75,
  glitchSpeed = 50,
  glitchIntensity = 0.05,
  vignette = true,
  paused = false,
  className,
  children,
  ...props
}: FallingGlitchProps) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  // Everything the animation reads lives in one ref, so changing a prop never restarts it.
  const cfg = React.useRef({ colors, characters, fontSize, background, fallSpeed, glitchSpeed, glitchIntensity, paused });
  cfg.current = { colors, characters, fontSize, background, fallSpeed, glitchSpeed, glitchIntensity, paused };
  // Only things that change the grid or the look rebuild it. Speeds are read live.
  const kickRef = React.useRef<() => void>(() => {});
  const key = `${colors.join()}|${characters}|${fontSize}|${background}`;

  React.useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cells: Cell[] = [];
    let w = 0;
    let h = 0;
    let rowH = 0;
    let rows = 0;
    let raf = 0;
    let last = 0;
    let lastGlitch = 0;
    let visible = true;

    const rand = <T,>(list: ArrayLike<T>) => list[Math.floor(Math.random() * list.length)];

    const draw = () => {
      const c = cfg.current;
      if (c.background) {
        ctx.fillStyle = c.background;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      ctx.font = `${c.fontSize}px monospace`;
      ctx.textBaseline = "top";
      let fill = "";
      for (const cell of cells) {
        if (cell.y < -rowH || cell.y > h) continue;
        if (cell.color !== fill) ctx.fillStyle = fill = cell.color;
        ctx.fillText(cell.char, cell.x, cell.y);
      }
    };

    const build = () => {
      const c = cfg.current;
      const dpr = window.devicePixelRatio || 1;
      const rect = box.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${c.fontSize}px monospace`;
      const cw = ctx.measureText("M").width || c.fontSize * 0.6;
      rowH = c.fontSize * 1.2;
      const columns = Math.max(1, Math.floor(w / cw));
      rows = Math.max(1, Math.floor(h / rowH));
      // Two screens of characters, so a screen is always full while they wrap around.
      cells = Array.from({ length: columns * rows * 2 }, (_, i) => ({
        char: rand(c.characters),
        color: rand(c.colors),
        x: (i % columns) * cw,
        y: Math.floor(i / columns) * rowH - rows * rowH,
      }));
      draw();
    };

    const active = () => !cfg.current.paused && visible && !reduced.matches;

    // The loop only runs while something is moving; it stops when paused, offscreen or reduced-motion.
    const start = () => {
      if (raf || !active()) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    kickRef.current = start;

    const frame = (t: number) => {
      raf = 0;
      if (!active()) return;
      raf = requestAnimationFrame(frame);
      const c = cfg.current;
      const dt = last ? Math.min(3, (t - last) / 16.667) : 1; // keeps the speed the same on any screen
      last = t;
      if (t - lastGlitch > c.glitchSpeed) {
        lastGlitch = t;
        const n = Math.floor(cells.length * c.glitchIntensity);
        for (let i = 0; i < n; i++) {
          const cell = cells[Math.floor(Math.random() * cells.length)];
          if (cell) {
            cell.char = rand(c.characters);
            cell.color = rand(c.colors);
          }
        }
      }
      const span = rows * rowH * 2;
      for (const cell of cells) {
        cell.y += c.fallSpeed * dt;
        if (cell.y > h) cell.y -= span;
      }
      draw();
    };

    build();
    start();

    const ro = new ResizeObserver(build);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(box);
    const onMotion = () => {
      draw();
      start();
    };
    reduced.addEventListener("change", onMotion);

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      kickRef.current = () => {};
      ro.disconnect();
      io.disconnect();
      reduced.removeEventListener("change", onMotion);
    };
  }, [key]);

  // Resume the loop when `paused` flips back to false.
  React.useEffect(() => {
    kickRef.current();
  }, [paused]);

  return (
    <div
      ref={boxRef}
      data-slot="falling-glitch"
      className={cn("relative isolate size-full overflow-hidden", className)}
      style={background ? { backgroundColor: background } : undefined}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 -z-10" />
      {vignette && background && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: `radial-gradient(circle, transparent 70%, ${background} 100%)` }}
        />
      )}
      {children && <div className="relative z-10 flex size-full items-center justify-center">{children}</div>}
    </div>
  );
}

export default FallingGlitch;
