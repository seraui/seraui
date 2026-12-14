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
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (reduced || words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval, reduced]);

  const safeIndex = words.length > 0 ? index % words.length : 0;

  return (
    <span data-slot="morphing-text" className={cn("inline-grid", className)} {...props}>
      <span className="sr-only" aria-live="polite">
        {words[safeIndex] ?? ""}
      </span>
      {/* Every word shares one grid cell, so the width never jumps. */}
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className={cn(
            "col-start-1 row-start-1 text-center transition-[opacity,filter,scale] duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
            i === safeIndex ? "scale-100 opacity-100 blur-0" : "scale-95 opacity-0 blur-sm"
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
