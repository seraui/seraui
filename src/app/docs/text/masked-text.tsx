import * as React from "react";
import { cn } from "@/lib/utils";

export interface MaskedTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL shown through the letters. */
  image: string;
  /** Seconds for the slow pan across the image. */
  speed?: number;
}

function MaskedText({ image, speed = 12, className, style, children, ...props }: MaskedTextProps) {
  return (
    <span
      data-slot="masked-text"
      className={cn(
        "inline-block bg-primary bg-[length:150%_auto] bg-clip-text font-black uppercase text-transparent animate-text-mask-pan motion-reduce:animate-none",
        className
      )}
      style={{
        backgroundImage: `url(${image})`,
        backgroundPosition: "center",
        "--pan-duration": `${speed}s`,
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {children}
    </span>
  );
}

export { MaskedText };
export default MaskedText;
