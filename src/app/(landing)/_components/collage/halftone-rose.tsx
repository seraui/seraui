'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef } from 'react';

/** Drawing size and the distance between dots, in CSS pixels. */
const SIZE = 760;
const STEP = 9;

/**
 * The hero's rose, printed in the hero's halftone dots, in the current text colour.
 * On a light page the shadows get the big dots. On a dark page the highlights do.
 */
export const HalftoneRose = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !resolvedTheme) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const n = Math.floor(SIZE / STEP);
      const rows = Math.floor(SIZE / (STEP * 0.866));
      const sample = document.createElement('canvas');
      sample.width = n * 2;
      sample.height = rows;
      const s = sample.getContext('2d', { willReadFrequently: true });
      if (!s) return;
      s.drawImage(img, 0, 0, n * 2, rows);
      const { data } = s.getImageData(0, 0, n * 2, rows);

      canvas.width = canvas.height = SIZE * 2;
      ctx.scale(2, 2);
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < n; c++) {
          // Every other row shifts half a step, like a printer's screen.
          const i = (r * n * 2 + c * 2 + (r % 2)) * 4;
          if (data[i + 3] < 128) continue;
          // The petals differ most in green and blue. Red is almost flat.
          const light = Math.min(1, Math.max(0, ((data[i + 1] + data[i + 2]) / 2 - 45) / 165));
          const ink = resolvedTheme === 'dark' ? light : 1 - light;
          const radius = STEP * (0.07 + 0.5 * Math.pow(ink, 0.9));
          const x = (c + 0.25 + (r % 2) * 0.5) * STEP;
          const y = (r + 0.5) * STEP * 0.866;
          ctx.moveTo(x + radius, y);
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };
    img.src = '/images/rose.webp';
    return () => {
      cancelled = true;
    };
  }, [resolvedTheme]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
};
