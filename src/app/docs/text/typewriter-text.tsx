"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TypewriterTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  words: string[];
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Milliseconds per deleted character. */
  deleteSpeed?: number;
  /** Milliseconds to wait after a word is complete. */
  pause?: number;
  /** Keep cycling. When false, the last word stays. */
  loop?: boolean;
  cursor?: boolean;
}

function TypewriterText({
  words,
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1600,
  loop = true,
  cursor = true,
  className,
  ...props
}: TypewriterTextProps) {
  const [index, setIndex] = React.useState(0);
  const [length, setLength] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const safeIndex = words.length > 0 ? index % words.length : 0;

  React.useEffect(() => {
    if (reduced || words.length === 0) return;
    const word = words[safeIndex] ?? "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!deleting) {
      if (length < word.length) {
        timer = setTimeout(() => setLength(length + 1), typeSpeed);
      } else if (loop || safeIndex < words.length - 1) {
        timer = setTimeout(() => setDeleting(true), pause);
      }
    } else if (length > 0) {
      timer = setTimeout(() => setLength(length - 1), deleteSpeed);
    } else {
      setDeleting(false);
      setIndex((safeIndex + 1) % words.length);
    }
    return () => clearTimeout(timer);
  }, [safeIndex, length, deleting, reduced, words, typeSpeed, deleteSpeed, pause, loop]);

  const shown = reduced ? words[0] ?? "" : (words[safeIndex] ?? "").slice(0, length);

  return (
    <span data-slot="typewriter-text" className={cn("inline-block", className)} {...props}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {shown}
        {cursor && !reduced && (
          <span className="ml-0.5 inline-block h-[1em] w-[0.1em] translate-y-[0.15em] animate-text-caret bg-current motion-reduce:animate-none" />
        )}
      </span>
    </span>
  );
}

export { TypewriterText };
export default TypewriterText;
