'use client';

import { useEffect, useRef } from 'react';
import type { TestimonialItem } from './data';

const SIZE = 480;
const COLS = 76;
const STEP = SIZE / COLS;
const ROW = STEP * 0.866;
const ROWS = Math.floor(SIZE / ROW);
const DURATION = 450;

/** Dot sizes for a photo, from 0 to 1. Contrast is stretched, so dull photos still print. */
const readDots = (img: HTMLImageElement, crop: TestimonialItem['crop']) => {
  const sample = document.createElement('canvas');
  sample.width = COLS * 2;
  sample.height = ROWS;
  const s = sample.getContext('2d', { willReadFrequently: true })!;
  s.fillStyle = '#fff';
  s.fillRect(0, 0, COLS * 2, ROWS);
  s.imageSmoothingQuality = 'high';
  const { x, y, size } = crop ?? { x: 0, y: 0, size: 1 };
  const { width: w, height: h } = img;
  s.drawImage(img, x * w, y * h, size * w, size * h, 0, 0, COLS * 2, ROWS);
  const { data } = s.getImageData(0, 0, COLS * 2, ROWS);
  const light = new Float32Array(COLS * ROWS);
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const i = (r * COLS * 2 + c * 2 + (r % 2)) * 4;
      light[r * COLS + c] = 0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2];
    }
  const sorted = Float32Array.from(light).sort();
  const lo = sorted[Math.floor(sorted.length * 0.03)];
  const hi = sorted[Math.floor(sorted.length * 0.97)];
  return light.map((v) => {
    const l = Math.min(1, Math.max(0, (v - lo) / (hi - lo || 1)));
    return Math.pow(1 - l, 0.85);
  });
};

/**
 * A photo printed in dots, in the current text colour. The dots grow in the
 * first time it is seen, and change size when the photo changes.
 */
export const HalftonePhoto = ({
  item,
  className,
  style,
}: {
  item: TestimonialItem;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const dots = useRef(new Float32Array(COLS * ROWS));

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let frame = 0;
    let cancelled = false;

    const draw = () => {
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.beginPath();
      dots.current.forEach((size, i) => {
        const radius = size * STEP * 0.6;
        if (radius < 0.25) return;
        const r = Math.floor(i / COLS);
        const x = ((i % COLS) + 0.25 + (r % 2) * 0.5) * STEP;
        const y = (r + 0.5) * ROW;
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      });
      ctx.fill();
    };

    const print = (target: Float32Array) => {
      const from = dots.current.slice();
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = performance.now();
      const tick = (now: number) => {
        const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / DURATION));
        const eased = 1 - Math.pow(1 - t, 4);
        dots.current = target.map((to, i) => from[i] + (to - from[i]) * eased);
        draw();
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const img = new Image();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        img.onload = () => !cancelled && print(readDots(img, item.crop));
        img.src = `/images/testimonials/${item.photo}.webp`;
      },
      { threshold: 0.25 }
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [item]);

  return (
    <canvas
      ref={ref}
      width={SIZE * 2}
      height={SIZE * 2}
      aria-hidden="true"
      className={className}
      style={style}
    />
  );
};
