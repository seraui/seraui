import * as React from "react";
import { cn } from "@/lib/utils";

export interface AuroraTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  /** Two or more CSS colors. The first is repeated at the end for a seamless loop. */
  colors?: string[];
  /** Higher is faster. 1 is a ten second loop. */
  speed?: number;
  /** Add a soft blurred glow behind the text. */
  glow?: boolean;
  /** Turn the movement off and keep the gradient still. */
  animate?: boolean;
}

const DEFAULT_COLORS = ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"];

function AuroraText({
  children,
  colors = DEFAULT_COLORS,
  speed = 1,
  glow = false,
  animate = true,
  className,
  style,
  ...props
}: AuroraTextProps) {
  const palette = colors.length > 0 ? colors : DEFAULT_COLORS;
  const safeSpeed = Number.isFinite(speed) ? Math.max(speed, 0.1) : 1;
  // Three soft lights drift over a slow sweep of the whole palette. Each layer repeats, and one
  // loop of `aurora-text` moves it by exactly one repeat, so the loop has no seam.
  const light = (i: number, size: string) =>
    `radial-gradient(ellipse ${size} at 50% 50%, ${palette[i % palette.length]}, transparent)`;
  const gradient: React.CSSProperties = {
    backgroundImage: [
      light(1, "38% 48%"),
      light(2, "42% 46%"),
      light(3, "30% 48%"),
      `linear-gradient(100deg, ${[...palette, palette[0]].join(", ")})`,
    ].join(", "),
    backgroundSize: "150% 150%, 125% 200%, 200% 150%, 200% 100%",
    ["--aurora-duration" as string]: `${10 / safeSpeed}s`,
  };
  const layer =
    "bg-clip-text text-transparent" +
    (animate ? " animate-aurora-text motion-reduce:animate-none" : "");

  return (
    <span
      data-slot="aurora-text"
      className={cn("relative inline-block", className)}
      style={style}
      {...props}
    >
      <span className="sr-only">{children}</span>
      {glow && (
        <span
          aria-hidden="true"
          className={cn("absolute inset-0 select-none opacity-60 blur-xl", layer)}
          style={gradient}
        >
          {children}
        </span>
      )}
      <span aria-hidden="true" className={cn("relative", layer)} style={gradient}>
        {children}
      </span>
    </span>
  );
}

export { AuroraText };
export default AuroraText;
