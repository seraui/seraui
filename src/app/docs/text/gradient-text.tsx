import * as React from "react";
import { cn } from "@/lib/utils";

export interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Two or more CSS colors. The first is repeated at the end for a seamless loop. */
  colors?: string[];
  /** Seconds for one full cycle. */
  speed?: number;
  animate?: boolean;
}

function GradientText({
  colors = ["#6366f1", "#ec4899", "#f59e0b"],
  speed = 6,
  animate = true,
  className,
  style,
  children,
  ...props
}: GradientTextProps) {
  const palette = colors.length > 0 ? colors : ["#6366f1", "#ec4899", "#f59e0b"];

  return (
    <span
      data-slot="gradient-text"
      className={cn(
        "inline-block bg-[length:300%_100%] bg-clip-text text-transparent",
        animate && "animate-text-gradient motion-reduce:animate-none",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(90deg, ${[...palette, palette[0]].join(", ")})`,
        "--gradient-duration": `${speed}s`,
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {children}
    </span>
  );
}

export { GradientText };
export default GradientText;
