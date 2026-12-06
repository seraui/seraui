"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MorphingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  words: string[];
  /** Milliseconds each word stays on screen. */
  interval?: number;
}

function MorphingText({ words, interval = 2400, className, ...props }: MorphingTextProps) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span data-slot="morphing-text" className={cn("inline-grid", className)} {...props}>
      <span className="sr-only" aria-live="polite">
        {words[index]}
      </span>
      {/* Every word shares one grid cell, so the width never jumps. */}
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={cn(
            "col-start-1 row-start-1 text-center transition-[opacity,filter,transform,translate,scale,rotate] duration-700 ease-out motion-reduce:transition-none",
            i === index ? "scale-100 opacity-100 blur-0" : "scale-95 opacity-0 blur-md"
          )}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export { MorphingText };
export default MorphingText;
