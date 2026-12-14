"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";

export interface RandomTextRevealProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /** What starts the reveal. */
  trigger?: "hover" | "click" | "view" | "mount";
  /** Total milliseconds for the reveal. */
  duration?: number;
  /** Milliseconds between scramble updates. */
  interval?: number;
  /** Custom scramble characters. By default letters keep their case and digits stay digits. */
  characters?: string;
  /** Classes for the letters that are still scrambled. */
  scrambledClassName?: string;
  onComplete?: () => void;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3";
}

function randomFor(char: string, custom?: string) {
  if (!char.trim()) return char;
  if (custom) return custom[Math.floor(Math.random() * custom.length)];
  const pool = LOWER.includes(char) ? LOWER : UPPER.includes(char) ? UPPER : DIGITS.includes(char) ? DIGITS : null;
  // Punctuation and symbols are left alone, so the text keeps its shape.
  return pool ? pool[Math.floor(Math.random() * pool.length)] : char;
}

function RandomTextReveal({
  text,
  trigger = "hover",
  duration = 800,
  interval = 40,
  characters,
  scrambledClassName = "text-primary",
  onComplete,
  as: Tag = "span",
  className,
  tabIndex: tabIndexProp,
  role: roleProp,
  onPointerEnter,
  onFocus,
  onClick,
  onKeyDown,
  ...props
}: RandomTextRevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [cells, setCells] = React.useState<{ char: string; done: boolean }[] | null>(null);
  const timer = React.useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  const stop = React.useCallback(() => {
    clearInterval(timer.current);
    timer.current = undefined;
  }, []);

  const play = React.useCallback(() => {
    stop();
    if (
      duration <= 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCells(null);
      onCompleteRef.current?.();
      return;
    }
    const chars = Array.from(text);
    const start = performance.now();
    const step = () => {
      const progress = (performance.now() - start) / duration;
      if (progress >= 1) {
        stop();
        setCells(null);
        onCompleteRef.current?.();
        return;
      }
      const resolved = progress * chars.length;
      setCells(
        chars.map((char, i) =>
          i < resolved || !char.trim()
            ? { char, done: true }
            : { char: randomFor(char, characters), done: false }
        )
      );
    };
    step();
    timer.current = setInterval(step, Math.max(1, interval));
  }, [text, duration, interval, characters, stop]);

  React.useEffect(() => {
    return () => {
      stop();
      setCells(null);
    };
  }, [stop, text, trigger]);

  React.useEffect(() => {
    if (trigger === "mount") play();
  }, [trigger, play]);

  // trigger="view": start once the text is really on screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || trigger !== "view") return;
    let wait: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(wait);
        if (!entry.isIntersecting) return;
        // Wait a moment: while the page loads, layout can briefly put the text on screen.
        wait = setTimeout(() => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            observer.disconnect();
            play();
          }
        }, 150);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(wait);
      observer.disconnect();
    };
  }, [trigger, play]);

  const interactive = trigger === "hover" || trigger === "click";
  const resolvedTabIndex = tabIndexProp ?? (interactive ? 0 : undefined);
  const resolvedRole =
    roleProp ?? (trigger === "click" && resolvedTabIndex !== -1 ? "button" : undefined);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-slot="random-text-reveal"
      role={resolvedRole}
      tabIndex={resolvedTabIndex}
      className={cn(
        "relative inline-grid outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        interactive && "cursor-pointer",
        className
      )}
      onPointerEnter={(event) => {
        if (trigger === "hover" && event.pointerType !== "touch") {
          play();
        }
        onPointerEnter?.(event as React.PointerEvent<HTMLElement>);
      }}
      onFocus={(event) => {
        if (trigger === "hover") {
          let isFocusVisible = true;
          try {
            isFocusVisible = event.currentTarget.matches(":focus-visible");
          } catch {
            // Fallback for environments without :focus-visible support.
          }
          if (isFocusVisible) play();
        }
        onFocus?.(event as React.FocusEvent<HTMLElement>);
      }}
      onClick={(event) => {
        if (trigger === "click") play();
        onClick?.(event as React.MouseEvent<HTMLElement>);
      }}
      onKeyDown={(event) => {
        if (trigger === "click" && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          play();
        }
        onKeyDown?.(event as React.KeyboardEvent<HTMLElement>);
      }}
      {...props}
    >
      {/* The real text always sets the width and is what screen readers read. */}
      <span className={cn("col-start-1 row-start-1", cells && "opacity-0")}>{text}</span>
      {cells && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
          {cells.map((cell, i) => (
            <span key={i} className={cn(!cell.done && scrambledClassName)}>
              {cell.char}
            </span>
          ))}
        </span>
      )}
    </Tag>
  );
}

export { RandomTextReveal };
export default RandomTextReveal;
