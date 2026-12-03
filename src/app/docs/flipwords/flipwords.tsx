"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const effects = {
  /** Letters blur in one by one, the old word floats away. */
  blur: { enter: "", exit: "animate-flip-word-out", letters: true },
  /** The word turns over like a split-flap sign. */
  flip: { enter: "animate-flip-3d-in", exit: "animate-flip-3d-out", letters: false },
  /** The word rolls up like a slot machine. */
  slide: { enter: "animate-flip-slide-in", exit: "animate-flip-slide-out", letters: false },
  /** A plain cross-fade. */
  fade: { enter: "animate-flip-fade-in", exit: "animate-flip-fade-out", letters: false },
} as const;

export type FlipWordsEffect = keyof typeof effects;

export interface FlipWordsProps extends React.HTMLAttributes<HTMLSpanElement> {
  words: string[];
  effect?: FlipWordsEffect;
  /** Milliseconds each word stays on screen. */
  duration?: number;
  /** Milliseconds between letters when `effect="blur"`. */
  stagger?: number;
  /** Reserve the width of the longest word so the text after it never moves. */
  reserveSpace?: boolean;
  /** Stop cycling while the pointer is over the words. */
  pauseOnHover?: boolean;
}

function Letters({ word, stagger }: { word: string; stagger: number }) {
  let index = 0;
  return (
    <>
      {word.split(" ").map((part, w, parts) => (
        <React.Fragment key={w}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(part).map((char) => (
              <span
                key={index}
                className="inline-block animate-flip-letter-in motion-reduce:animate-none"
                style={{ animationDelay: `${index++ * stagger}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          {w < parts.length - 1 && " "}
        </React.Fragment>
      ))}
    </>
  );
}

function FlipWords({
  words,
  effect = "blur",
  duration = 3000,
  stagger = 40,
  reserveSpace = false,
  pauseOnHover = true,
  className,
  ...props
}: FlipWordsProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [index, setIndex] = React.useState(0);
  const [leaving, setLeaving] = React.useState<{ id: number; word: string } | null>(null);
  const [hovered, setHovered] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const count = words.length;
  const paused = (pauseOnHover && hovered) || !inView;
  const style = effects[effect];

  // Only cycle while the words are on screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setTimeout(() => {
      setLeaving({ id: index, word: words[index % count] });
      setIndex((i) => (i + 1) % count);
    }, duration);
    return () => clearTimeout(timer);
  }, [index, count, duration, paused, words]);

  if (count === 0) return null;
  const current = words[index % count];
  // `className` goes on every word layer, so gradients and colors apply to the visible text only.
  const layer = cn("whitespace-nowrap motion-reduce:animate-none", className);

  return (
    <span
      ref={ref}
      data-slot="flip-words"
      className="relative inline-grid px-1 text-left [perspective:600px]"
      onPointerEnter={pauseOnHover ? () => setHovered(true) : undefined}
      onPointerLeave={pauseOnHover ? () => setHovered(false) : undefined}
      {...props}
    >
      <span className="sr-only">{words.join(", ")}</span>
      {reserveSpace &&
        words.map((word) => (
          <span key={word} aria-hidden="true" className={cn("invisible col-start-1 row-start-1", layer)}>
            {word}
          </span>
        ))}
      <span key={index} aria-hidden="true" className={cn("col-start-1 row-start-1", layer, style.enter)}>
        {style.letters ? <Letters word={current} stagger={stagger} /> : current}
      </span>
      {leaving && (
        <span
          key={`leaving-${leaving.id}`}
          aria-hidden="true"
          onAnimationEnd={() => setLeaving(null)}
          className={cn(
            "pointer-events-none absolute left-1 top-0 motion-reduce:hidden",
            layer,
            style.exit
          )}
        >
          {leaving.word}
        </span>
      )}
    </span>
  );
}

export { FlipWords };
export default FlipWords;
