"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const DEFAULT_CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+=[]{}|;:,.<>?";

export interface DecryptingTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /** Milliseconds between each character being resolved. */
  speed?: number;
  /** Milliseconds before the first character resolves. */
  delay?: number;
  /** Milliseconds between scramble updates. */
  scrambleInterval?: number;
  /** Characters used for the scramble. */
  characters?: string;
  /** Which characters resolve first. */
  order?: "start" | "end" | "center" | "random";
  /** `view` starts when the text scrolls into view, `mount` starts at once. */
  trigger?: "view" | "mount";
  /** Play again when the pointer enters the text. */
  replayOnHover?: boolean;
  /** Classes for characters that are still scrambled. */
  scrambledClassName?: string;
  onComplete?: () => void;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3";
}

type Cell = { char: string; done: boolean };

function resolveOrder(text: string, order: NonNullable<DecryptingTextProps["order"]>) {
  const indexes = Array.from(text).flatMap((c, i) => (c.trim() ? [i] : []));
  let sorted = indexes;
  if (order === "end") sorted = [...indexes].reverse();
  if (order === "center") {
    const mid = (text.length - 1) / 2;
    sorted = [...indexes].sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
  }
  if (order === "random") {
    sorted = [...indexes];
    for (let i = sorted.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    }
  }
  // rank[i] is the position of character i in the reveal sequence.
  const rank: number[] = new Array(text.length).fill(-1);
  sorted.forEach((charIndex, position) => (rank[charIndex] = position));
  return rank;
}

function DecryptingText({
  text,
  speed = 60,
  delay = 0,
  scrambleInterval = 40,
  characters = DEFAULT_CHARACTERS,
  order = "start",
  trigger = "view",
  replayOnHover = false,
  scrambledClassName = "text-primary",
  onComplete,
  onPointerEnter,
  as: Tag = "p",
  className,
  ...props
}: DecryptingTextProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [started, setStarted] = React.useState(trigger === "mount");
  const [run, setRun] = React.useState(0);
  const [cells, setCells] = React.useState<Cell[] | null>(null);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  // trigger="view": start once the text is really on screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || trigger !== "view") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        // Wait a moment: while the page loads, layout can briefly put the text on screen.
        timer = setTimeout(() => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            setStarted(true);
            observer.disconnect();
          }
        }, 150);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [trigger]);

  React.useEffect(() => {
    if (!started) return;
    const chars = Array.from(text);
    const finalCells = chars.map((char) => ({ char, done: true }));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !characters) {
      setCells(finalCells);
      onCompleteRef.current?.();
      return;
    }

    const rank = resolveOrder(text, order);
    const pool = Array.from(characters);
    const begin = performance.now();
    let lastScramble = -Infinity;
    let lastDone = -1;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - begin - delay;
      const resolved = elapsed < 0 ? 0 : Math.floor(elapsed / speed) + 1;
      const finished = resolved >= chars.filter((c) => c.trim()).length;

      if (finished) {
        setCells(finalCells);
        onCompleteRef.current?.();
        return;
      }
      if (now - lastScramble >= scrambleInterval || resolved !== lastDone) {
        lastScramble = now;
        lastDone = resolved;
        setCells(
          chars.map((char, i) =>
            !char.trim() || rank[i] < resolved
              ? { char, done: true }
              : { char: pool[Math.floor(Math.random() * pool.length)], done: false }
          )
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, run, text, speed, delay, scrambleInterval, characters, order]);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-slot="decrypting-text"
      className={cn("font-mono", className)}
      {...props}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (replayOnHover && started) setRun((r) => r + 1);
      }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={cn(!cells && "invisible")}>
        {cells
          ? cells.map((cell, i) => (
              <span key={i} className={cn(!cell.done && scrambledClassName)}>
                {cell.char}
              </span>
            ))
          : text}
      </span>
    </Tag>
  );
}

export { DecryptingText };
export default DecryptingText;
