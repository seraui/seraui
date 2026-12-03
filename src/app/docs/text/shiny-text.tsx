import * as React from "react";
import { cn } from "@/lib/utils";

export interface ShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Seconds for one sweep. */
  speed?: number;
  disabled?: boolean;
}

function ShinyText({ speed = 3, disabled = false, className, style, children, ...props }: ShinyTextProps) {
  return (
    <span
      data-slot="shiny-text"
      className={cn(
        "inline-block bg-[linear-gradient(110deg,color-mix(in_srgb,var(--color-foreground)_35%,transparent)_40%,var(--color-foreground)_50%,color-mix(in_srgb,var(--color-foreground)_35%,transparent)_60%)] bg-[length:250%_100%] bg-clip-text text-transparent",
        !disabled && "animate-text-shine motion-reduce:animate-none",
        className
      )}
      style={{ "--shine-duration": `${speed}s`, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </span>
  );
}

export { ShinyText };
export default ShinyText;
