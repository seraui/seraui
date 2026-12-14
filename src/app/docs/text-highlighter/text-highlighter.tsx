"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type HighlightDirection = "ltr" | "rtl" | "ttb" | "btt";
export type HighlightVariant = "block" | "marker" | "underline";

export interface TextHighlighterProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  children: React.ReactNode;
  /** What starts the highlight. `ref` is controlled with the ref handle. */
  trigger?: "inView" | "hover" | "auto" | "ref";
  direction?: HighlightDirection;
  /** `block` fills the text, `marker` covers its lower part, `underline` is a line under it. */
  variant?: HighlightVariant;
  /** Any CSS colour or gradient. Defaults to a soft tint of the theme's primary colour. */
  color?: string;
  /** Milliseconds the highlight takes to sweep across. */
  duration?: number;
  /** Milliseconds to wait before it starts. */
  delay?: number;
  /** Highlight once and keep it. When false, it resets when the text leaves the screen. */
  once?: boolean;
  /** Fraction of the text that must be visible for `inView`. */
  amount?: number;
  /** Classes for the highlighted inner span, such as `rounded-md px-1`. */
  highlightClassName?: string;
  as?: React.ElementType;
}

export interface TextHighlighterRef {
  animate: (direction?: HighlightDirection) => void;
  reset: () => void;
}

const DEFAULT_COLOR = "color-mix(in oklab, var(--primary) 35%, transparent)";

const TextHighlighter = React.forwardRef<TextHighlighterRef, TextHighlighterProps>(
  function TextHighlighter(
    {
      children,
      trigger = "inView",
      direction = "ltr",
      variant = "block",
      color = DEFAULT_COLOR,
      duration = 800,
      delay = 0,
      once = true,
      amount = 0.3,
      highlightClassName,
      as: Tag = "span",
      className,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) {
    const outer = React.useRef<HTMLElement>(null);
    const [active, setActive] = React.useState(false);
    const [dir, setDir] = React.useState(direction);
    const [reduced, setReduced] = React.useState(false);
    const [instant, setInstant] = React.useState(false);
    const directionRef = React.useRef(direction);
    directionRef.current = direction;
    const replayRaf = React.useRef<number | undefined>(undefined);
    const cancelReplay = React.useCallback(() => {
      if (replayRaf.current !== undefined) {
        cancelAnimationFrame(replayRaf.current);
        replayRaf.current = undefined;
      }
    }, []);
    React.useEffect(() => cancelReplay, [cancelReplay]);

    React.useEffect(() => setDir(direction), [direction]);
    React.useEffect(() => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReduced(mq.matches);
      const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }, []);

    React.useImperativeHandle(ref, () => ({
      // Always restarts from empty, so calling it again replays the sweep.
      // Without an argument it uses the `direction` prop, not the last one used.
      animate: (d) => {
        cancelReplay();
        setInstant(true);
        setActive(false);
        setDir(d ?? directionRef.current);
        replayRaf.current = requestAnimationFrame(() => {
          replayRaf.current = requestAnimationFrame(() => {
            replayRaf.current = undefined;
            setInstant(false);
            setActive(true);
          });
        });
      },
      reset: () => {
        cancelReplay();
        setInstant(false);
        setActive(false);
        setDir(directionRef.current);
      },
    }));

    React.useEffect(() => {
      if (trigger === "auto") setActive(true);
    }, [trigger]);

    React.useEffect(() => {
      const el = outer.current;
      if (!el || trigger !== "inView") return;
      let wait: ReturnType<typeof setTimeout> | undefined;
      const observer = new IntersectionObserver(
        ([entry]) => {
          clearTimeout(wait);
          if (!entry.isIntersecting) {
            if (!once) setActive(false);
            return;
          }
          // Wait a moment: while the page loads, layout can briefly put the text on screen.
          wait = setTimeout(() => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              setActive(true);
              if (once) observer.disconnect();
            }
          }, 150);
        },
        { threshold: amount }
      );
      observer.observe(el);
      return () => {
        clearTimeout(wait);
        observer.disconnect();
      };
    }, [trigger, once, amount]);

    const vertical = dir === "ttb" || dir === "btt";
    const thickness = variant === "underline" ? "0.18em" : variant === "marker" ? "55%" : "100%";
    const size = vertical
      ? active ? "100% 100%" : "100% 0%"
      : active ? `100% ${thickness}` : `0% ${thickness}`;
    const x = dir === "rtl" ? "100%" : "0%";
    const y = vertical ? (dir === "btt" ? "100%" : "0%") : variant === "block" ? "0%" : "100%";

    return (
      <Tag
        ref={outer as React.Ref<never>}
        data-slot="text-highlighter"
        data-active={active || undefined}
        onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
          if (trigger === "hover" && window.matchMedia("(hover: hover)").matches) {
            setActive(true);
          }
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
          if (trigger === "hover") setActive(false);
          onMouseLeave?.(e);
        }}
        className={className}
        {...props}
      >
        <span
          className={cn("[box-decoration-break:clone] [-webkit-box-decoration-break:clone]", highlightClassName)}
          style={{
            backgroundImage: color.includes("gradient") ? color : `linear-gradient(${color}, ${color})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: `${x} ${y}`,
            backgroundSize: size,
            transition: reduced || instant
              ? "none"
              : `background-size ${duration}ms cubic-bezier(0.23, 1, 0.32, 1) ${active ? delay : 0}ms`,
          }}
        >
          {children}
        </span>
      </Tag>
    );
  }
);

export { TextHighlighter };
export default TextHighlighter;
