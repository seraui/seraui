'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const SPACING = 11;
const MAX_RADIUS = 3;
/** Dots smaller than this are not worth drawing. */
const MIN_RADIUS = 0.3;
const GLOW_RADIUS = 200;
const GLOW_STRENGTH = 0.85;

/**
 * Dot size from 0 to 1 at a point of the field: dense at the top, gone by ~80%
 * of the height, a touch heavier at the edges.
 */
const density = (x: number, y: number, w: number, h: number) => {
  const v = Math.max(0, 1 - y / (h * 0.82));
  const edge = Math.abs(x / w - 0.5) * 2;
  return Math.pow(v, 1.6) * (0.55 + 0.45 * edge);
};

/**
 * Halftone dots that fill the nearest positioned ancestor, in the current text
 * colour. Dots near the pointer swell. Animation frames are requested only
 * while the glow is moving or fading, never while idle.
 */
export const DotField = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canHover = window.matchMedia('(hover: hover)');

    let w = 0;
    let h = 0;
    let raf = 0;
    // The glow's strength and position, each easing towards its goal.
    let boost = 0;
    let target = 0;
    const p = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.beginPath();
      const half = SPACING / 2;
      for (let y = half; y < h; y += SPACING) {
        for (let x = half; x < w; x += SPACING) {
          let t = density(x, y, w, h);
          if (boost > 0) {
            const d = Math.hypot(x - p.x, y - p.y);
            if (d < GLOW_RADIUS) {
              const k = 1 - d / GLOW_RADIUS;
              t += (1 - t) * k * k * boost * GLOW_STRENGTH;
            }
          }
          const r = MAX_RADIUS * t;
          if (r < MIN_RADIUS) continue;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const tick = () => {
      boost += (target - boost) * 0.12;
      p.x += (goal.x - p.x) * 0.2;
      p.y += (goal.y - p.y) * 0.2;
      const settled =
        Math.abs(target - boost) < 0.005 &&
        Math.abs(goal.x - p.x) < 0.5 &&
        Math.abs(goal.y - p.y) < 0.5;
      // Land exactly on the goal, so no trace of the glow is left behind.
      if (settled) {
        boost = target;
        p.x = goal.x;
        p.y = goal.y;
      }
      draw();
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      if (target === 0) return;
      target = 0;
      kick();
    };

    // On the window, not the canvas: content and the site header sit on top.
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (!inside || !canHover.matches || reducedMotion.matches) {
        onLeave();
        return;
      }
      if (target === 0) {
        // Enter: start the glow where the pointer is, not where it left.
        p.x = x;
        p.y = y;
      }
      goal.x = x;
      goal.y = y;
      target = 1;
      kick();
    };

    // Reduced motion turned on mid-glow: drop the glow at once.
    const onReducedMotion = () => {
      if (!reducedMotion.matches) return;
      cancelAnimationFrame(raf);
      raf = 0;
      boost = target = 0;
      draw();
    };

    resize();
    setReady(true);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // The theme is a class on <html>; the dots follow its text colour.
    const root = document.documentElement;
    const mo = new MutationObserver(draw);
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    reducedMotion.addEventListener('change', onReducedMotion);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      reducedMotion.removeEventListener('change', onReducedMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 size-full transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
        ready ? 'opacity-100' : 'opacity-0',
        className
      )}
    />
  );
};
