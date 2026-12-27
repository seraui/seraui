'use client';

import { useEffect, useRef } from 'react';
import type { Theme } from './themes';

const SPACING = 13;
const MAX_RADIUS = 3.6;
/** Dots are pale at rest. Only the passing wave is in full color. */
const REST_ALPHA = 0.26;
/** Width of the wave, in px. */
const CREST = 170;
/** The crest is drawn in this many steps of strength. */
const STEPS = 5;
/** How fast a new color travels out from the hub, in px per second. */
export const WAVE_SPEED = 900;

type Wave = { theme: Theme; start: number };
type Box = { l: number; t: number; r: number; b: number };

/**
 * The hero's halftone dots, radiating from `[data-hub]` in the theme color. Fills the
 * parent, and dots shrink away around every `[data-clear]` inside it. It opens from the
 * hub once, when first seen, then stays still until a new theme spreads out as a wave.
 */
export const HalftoneBurst = ({ theme }: { theme: Theme }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const waves = useRef<Wave[]>([]);
  const kick = useRef<() => void>(() => {});
  const current = useRef(theme);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const hubEl = host?.querySelector('[data-hub]');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !hubEl || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let raf = 0;
    // Everything that stays fixed between resizes: position, distance from the hub, resting size.
    let dots: { x: number; y: number; d: number; size: number }[] = [];

    const draw = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const dark = document.documentElement.classList.contains('dark');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const list = waves.current;
      const fronts = list.map((v) =>
        reduced.matches ? Infinity : ((now - v.start) / 1000) * WAVE_SPEED
      );
      // One path per color and strength, so each frame is a handful of fills.
      const paths = list.map(() => Array.from({ length: STEPS + 1 }, () => new Path2D()));
      for (const { x, y, d, size } of dots) {
        let i = list.length - 1;
        while (i >= 0 && fronts[i] < d) i--;
        if (i < 0) continue;
        const behind = fronts[i] - d;
        const crest = behind < CREST ? Math.sin((behind / CREST) * Math.PI) : 0;
        const r = MAX_RADIUS * size * (1 + crest * 0.45);
        if (r < 0.35) continue;
        const path = paths[i][Math.round(crest * STEPS)];
        path.moveTo(x + r, y);
        path.arc(x, y, r, 0, Math.PI * 2);
      }
      list.forEach((v, i) => {
        ctx.fillStyle = dark ? v.theme.dark : v.theme.light;
        paths[i].forEach((path, step) => {
          ctx.globalAlpha = REST_ALPHA + (0.9 - REST_ALPHA) * (step / STEPS);
          ctx.fill(path);
        });
      });
      // The newest color has covered everything: forget the older ones.
      const settled = fronts[list.length - 1] > w + h;
      if (settled) waves.current = list.slice(-1);
      return settled;
    };

    const measure = () => {
      const base = host.getBoundingClientRect();
      const hub = hubEl.getBoundingClientRect();
      w = base.width;
      h = base.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const cx = hub.left + hub.width / 2 - base.left;
      const cy = hub.top + hub.height / 2 - base.top;
      const clear: Box[] = [...host.querySelectorAll('[data-clear]')].map((el) => {
        const b = el.getBoundingClientRect();
        return {
          l: b.left - base.left,
          t: b.top - base.top,
          r: b.right - base.left,
          b: b.bottom - base.top,
        };
      });
      const reach = hub.width * 0.63;
      dots = [];
      let row = 0;
      for (let y = SPACING / 2; y < h; y += SPACING * 0.866, row++) {
        for (let x = row % 2 ? SPACING : SPACING / 2; x < w; x += SPACING) {
          const dx = x - cx;
          const dy = y - cy;
          const d = Math.hypot(dx, dy);
          if (d >= reach) continue;
          let size = 1 - d / reach;
          for (const b of clear) {
            const gap = Math.hypot(
              Math.max(b.l - x, 0, x - b.r),
              Math.max(b.t - y, 0, y - b.b)
            );
            const k = Math.min(1, Math.max(0, (gap - 4) / 60));
            size *= k * k * (3 - 2 * k);
          }
          if (size > 0.05) dots.push({ x, y, d, size });
        }
      }
      draw(performance.now());
    };

    // Frames are requested only while a wave is travelling.
    const loop = (now: number) => {
      raf = draw(now) ? 0 : requestAnimationFrame(loop);
    };
    measure();
    kick.current = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    const open = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        open.disconnect();
        if (waves.current.length) return;
        waves.current = [{ theme: current.current, start: performance.now() }];
        kick.current();
      },
      // Wait until the top of the hub has scrolled up to the middle of the screen.
      { rootMargin: '0px 0px -50% 0px' }
    );
    open.observe(hubEl);
    // The theme is a class on <html>.
    const mode = new MutationObserver(() => draw(performance.now()));
    mode.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      open.disconnect();
      mode.disconnect();
    };
  }, []);

  useEffect(() => {
    if (current.current === theme) return;
    current.current = theme;
    waves.current = [...waves.current, { theme, start: performance.now() }];
    kick.current();
  }, [theme]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
};
