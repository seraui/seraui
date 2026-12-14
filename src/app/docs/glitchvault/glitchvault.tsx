"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlitchVaultProps extends React.HTMLAttributes<HTMLElement> {
  /** Any CSS color, including a variable such as `var(--primary)`. */
  glitchColor?: string;
  /** Radius around the pointer in px. */
  glitchRadius?: number;
  /** Characters the grid is drawn with. */
  characters?: string;
  /** Turn the effect off and render only the children. */
  disabled?: boolean;
  as?: React.ElementType;
}

const CELL_W = 10;
const CELL_H = 20;
const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*(){}[]<>?/";

function GlitchVault({
  glitchColor = "var(--primary)",
  glitchRadius = 120,
  characters = DEFAULT_CHARS,
  disabled = false,
  as: Component = "div",
  className,
  children,
  ...props
}: GlitchVaultProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const probeRef = React.useRef<HTMLSpanElement>(null);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (disabled || reduced || !root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let opacity = new Float32Array(0);
    let glyphs: string[] = [];
    let width = 0;
    let height = 0;
    let color = "#0af0f0";
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let last = 0;

    const pick = () => characters[Math.floor(Math.random() * characters.length)];

    // Resolve `var(--x)` and theme colors to a real color the canvas understands.
    const resolveColor = () => {
      const probe = probeRef.current;
      if (probe) color = getComputedStyle(probe).color || color;
    };

    const setup = () => {
      const dpr = window.devicePixelRatio || 1;
      width = root.clientWidth;
      height = root.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "15px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "top";
      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      opacity = new Float32Array(cols * rows);
      glyphs = Array.from({ length: cols * rows }, pick);
      draw();
    };

    // Returns true while any character is still visible or fading.
    const step = (dt: number) => {
      let busy = false;
      const r = glitchRadius;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          let target = 0;
          if (pointer) {
            const dx = col * CELL_W + CELL_W / 2 - pointer.x;
            const dy = row * CELL_H + CELL_H / 2 - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < r) target = 1 - d / r;
          }
          const cur = opacity[i];
          if (cur === 0 && target === 0) continue;
          if (cur < 0.01 && target > 0) glyphs[i] = pick();
          const next = cur + (target - cur) * Math.min(0.15 * (dt / 16), 1);
          opacity[i] = next < 0.01 && target === 0 ? 0 : next;
          // Still moving toward its target (a settled cell needs no more frames).
          if (opacity[i] > 0 && Math.abs(target - opacity[i]) > 0.005) busy = true;
        }
      }
      return busy;
    };

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = color;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const a = opacity[row * cols + col];
          if (a <= 0.01) continue;
          ctx!.globalAlpha = a;
          ctx!.fillText(glyphs[row * cols + col], col * CELL_W, row * CELL_H + 2);
        }
      }
      ctx!.globalAlpha = 1;
    }

    const frame = (t: number) => {
      const dt = last ? t - last : 16;
      last = t;
      const busy = step(dt);
      draw();
      if (busy) raf = requestAnimationFrame(frame);
      else raf = 0;
    };
    const wake = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (!pointer) resolveColor();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    resolveColor();
    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(root);
    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave, { passive: true });
    root.addEventListener("pointercancel", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointercancel", onLeave);
    };
  }, [disabled, reduced, glitchRadius, characters, glitchColor]);

  return (
    <Component
      ref={rootRef}
      data-slot="glitch-vault"
      className={cn("relative overflow-hidden rounded-2xl", className)}
      {...props}
    >
      {!disabled && !reduced && (
        <>
          <span
            ref={probeRef}
            aria-hidden="true"
            className="hidden"
            style={{ color: glitchColor }}
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 size-full opacity-70"
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </Component>
  );
}

export { GlitchVault };
export default GlitchVault;
