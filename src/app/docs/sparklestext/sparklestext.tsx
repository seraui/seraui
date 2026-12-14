"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Sparkle {
  id: number;
  color: string;
  size: number;
  top: number;
  left: number;
  duration: number;
  delay: number;
}

const DEFAULT_COLORS = ["#9E7AFF", "#FE8BBB"];

const random = (min: number, max: number) => Math.random() * (max - min) + min;

export interface SparklesTextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Any CSS colors. Each sparkle picks one at random. */
  colors?: string[];
  sparkleCount?: number;
  /** Average sparkle size in pixels. */
  sparkleSize?: number;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3";
}

function createSparkle(id: number, colors: string[], size: number): Sparkle {
  return {
    id,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: random(size * 0.7, size * 1.3),
    top: random(0, 100),
    left: random(0, 100),
    duration: random(1.5, 2.5),
    delay: random(0, 2.5),
  };
}

function SparklesText({
  children,
  colors = DEFAULT_COLORS,
  sparkleCount = 14,
  sparkleSize = 14,
  as: Tag = "span",
  className,
  ...props
}: SparklesTextProps) {
  const [sparkles, setSparkles] = React.useState<Sparkle[]>([]);
  const colorKey = colors.join("|");

  // Sparkles are random, so they are created after mount to keep server and client markup equal.
  React.useEffect(() => {
    const palette = colorKey ? colorKey.split("|").filter(Boolean) : DEFAULT_COLORS;
    const safePalette = palette.length > 0 ? palette : DEFAULT_COLORS;
    const count = Math.max(0, Math.floor(sparkleCount));
    const size = Math.max(1, sparkleSize);
    setSparkles(Array.from({ length: count }, (_, i) => createSparkle(i, safePalette, size)));
  }, [sparkleCount, sparkleSize, colorKey]);

  // When a sparkle fades out, move it somewhere new without triggering React re-renders.
  const handleIteration = (e: React.AnimationEvent<HTMLSpanElement>) => {
    e.currentTarget.style.top = `${random(0, 100)}%`;
    e.currentTarget.style.left = `${random(0, 100)}%`;
  };

  return (
    <Tag data-slot="sparkles-text" className={cn("relative inline-block", className)} {...props}>
      <span className="relative z-0">{children}</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {sparkles.map((s) => (
          <span
            key={s.id}
            onAnimationIteration={handleIteration}
            className="absolute z-10 animate-sparkle-twinkle motion-reduce:animate-none motion-reduce:opacity-75"
            style={
              {
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                marginTop: -s.size / 2,
                marginLeft: -s.size / 2,
                color: s.color,
                "--sparkle-duration": `${s.duration}s`,
                "--sparkle-delay": `${s.delay}s`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 200 200" fill="currentColor" className="size-full">
              <path d="M120 80L100 0 80 80 0 100l80 20 20 80 20-80 80-20-80-20z" />
            </svg>
          </span>
        ))}
      </span>
    </Tag>
  );
}

export { SparklesText };
export default SparklesText;
