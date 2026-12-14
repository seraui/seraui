"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NumberTickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  /** Where the count starts the first time. */
  from?: number;
  /** Milliseconds for one count. */
  duration?: number;
  /** Milliseconds to wait before counting. */
  delay?: number;
  decimalPlaces?: number;
  /** BCP 47 locale for the separators, such as `en-US` or `de-DE`. */
  locale?: string;
  /** `compact` shows 1.2K or 3.4M. */
  notation?: "standard" | "compact";
  prefix?: string;
  suffix?: string;
  /** `view` starts when the number scrolls into view, `mount` starts at once. */
  trigger?: "view" | "mount";
  onComplete?: () => void;
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

function NumberTicker({
  value,
  from = 0,
  duration = 2000,
  delay = 0,
  decimalPlaces = 0,
  locale = "en-US",
  notation = "standard",
  prefix = "",
  suffix = "",
  trigger = "view",
  onComplete,
  className,
  ...props
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [started, setStarted] = React.useState(trigger === "mount");
  const isStarted = trigger === "mount" || started;
  const [display, setDisplay] = React.useState(from);
  const current = React.useRef(from);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  // trigger="view": start once the number is really on screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || trigger !== "view" || isStarted) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        // Wait a moment: while the page loads, layout can briefly put the number on screen.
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
  }, [trigger, isStarted]);

  // Count from wherever the number is now, so a new `value` continues smoothly.
  React.useEffect(() => {
    if (!isStarted) return;
    const start = current.current;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      duration <= 0 ||
      !Number.isFinite(duration) ||
      start === value
    ) {
      current.current = value;
      setDisplay(value);
      onCompleteRef.current?.();
      return;
    }
    let raf = 0;
    const timer = setTimeout(() => {
      const begin = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - begin) / duration, 1);
        current.current = start + (value - start) * easeOutQuart(progress);
        setDisplay(current.current);
        if (progress < 1) raf = requestAnimationFrame(tick);
        else onCompleteRef.current?.();
      };
      raf = requestAnimationFrame(tick);
    }, Math.max(0, delay));
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [isStarted, value, duration, delay]);

  const formatter = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        notation,
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }),
    [locale, notation, decimalPlaces]
  );

  return (
    <span
      ref={ref}
      data-slot="number-ticker"
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      <span className="sr-only">
        {prefix}
        {formatter.format(value === 0 ? 0 : value)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {formatter.format(display === 0 ? 0 : display)}
        {suffix}
      </span>
    </span>
  );
}

export { NumberTicker };
export default NumberTicker;
