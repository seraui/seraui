"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Particle {
  left: number;
  top: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export interface ParticleTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  count?: number;
  /** Any CSS color. Defaults to the theme primary color. */
  color?: string;
}

function ParticleText({
  count = 28,
  color = "var(--color-primary)",
  className,
  children,
  ...props
}: ParticleTextProps) {
  const [particles, setParticles] = React.useState<Particle[]>([]);

  // Random values are created after mount so server and client markup match.
  React.useEffect(() => {
    setParticles(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        x: (Math.random() - 0.5) * 60,
        y: -10 - Math.random() * 40,
        size: 2 + Math.random() * 3,
        duration: 4 + Math.random() * 4,
        delay: -Math.random() * 6,
      }))
    );
  }, [count]);

  return (
    <span data-slot="particle-text" className={cn("relative inline-block px-6 py-4", className)} {...props}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute animate-text-particle rounded-full"
            style={
              {
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                backgroundColor: color,
                "--p-x": `${p.x}px`,
                "--p-y": `${p.y}px`,
                "--p-duration": `${p.duration}s`,
                "--p-delay": `${p.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
      <span className="relative font-bold">{children}</span>
    </span>
  );
}

export { ParticleText };
export default ParticleText;
