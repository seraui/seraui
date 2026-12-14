import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlitchTextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  children: string;
  /** Higher is faster. */
  speed?: number;
  /** Red and cyan color split on the glitch layers. */
  shadows?: boolean;
  /** Only glitch while hovered or focused. */
  onHover?: boolean;
}

function GlitchText({
  children,
  speed = 1,
  shadows = true,
  onHover = false,
  className,
  style,
  ...props
}: GlitchTextProps) {
  const safeSpeed = speed > 0 ? speed : 1;

  return (
    <span
      data-slot="glitch-text"
      data-text={children}
      tabIndex={onHover ? 0 : undefined}
      className={cn(
        "relative inline-block whitespace-nowrap font-black",
        "before:pointer-events-none before:whitespace-nowrap before:absolute before:left-[-3px] before:top-0 before:content-[attr(data-text)] before:[--glitch-duration:var(--glitch-b)] before:animate-text-glitch",
        "after:pointer-events-none after:whitespace-nowrap after:absolute after:left-[3px] after:top-0 after:content-[attr(data-text)] after:[--glitch-duration:var(--glitch-a)] after:animate-text-glitch",
        "motion-reduce:before:hidden motion-reduce:after:hidden",
        shadows && "before:[text-shadow:3px_0_#22d3ee] after:[text-shadow:-3px_0_#f43f5e]",
        onHover &&
          "rounded-sm before:opacity-0 after:opacity-0 before:[animation-play-state:paused] after:[animation-play-state:paused] [@media(hover:hover)]:hover:before:opacity-100 [@media(hover:hover)]:hover:after:opacity-100 [@media(hover:hover)]:hover:before:[animation-play-state:running] [@media(hover:hover)]:hover:after:[animation-play-state:running] focus-visible:before:opacity-100 focus-visible:after:opacity-100 focus-visible:before:[animation-play-state:running] focus-visible:after:[animation-play-state:running] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
      style={{
        "--glitch-a": `${3 / safeSpeed}s`,
        "--glitch-b": `${2 / safeSpeed}s`,
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {children}
    </span>
  );
}

export { GlitchText };
export default GlitchText;
