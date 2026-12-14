"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextRevealProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /**
   * `blur`: each unit fades and sharpens in once the text is visible.
   * `scroll`: units light up as the text scrolls through the screen.
   */
  variant?: "blur" | "scroll";
  /** Reveal one word at a time, or one character at a time. */
  by?: "word" | "character";
  /** `blur` only. Milliseconds between units. Defaults to 80 for words, 25 for characters. */
  stagger?: number;
  /** `blur` only. Seconds for one unit. */
  duration?: number;
  /** `blur` only. Play once, or again every time the text re-enters the screen. */
  once?: boolean;
  /** `scroll` only. Opacity of units that are not revealed yet, from 0 to 1. */
  dim?: number;
  as?: "p" | "h1" | "h2" | "h3" | "div" | "blockquote";
}

function TextReveal({
  text,
  variant = "blur",
  by = "word",
  stagger,
  duration,
  once = true,
  dim = 0.2,
  as: Tag = "p",
  className,
  style,
  ...props
}: TextRevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);

  const words = React.useMemo(
    () => text.split(/\s+/).filter(Boolean),
    [text]
  );
  const total = React.useMemo(
    () =>
      by === "word"
        ? words.length
        : words.reduce((sum, w) => sum + Array.from(w).length, 0),
    [words, by]
  );

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // blur: start when the text enters the screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || variant !== "blur") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          // Wait a moment first. While the page loads, layout can briefly put the text on
          // screen before it settles below the fold, which would play the animation unseen.
          timer = setTimeout(() => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              setVisible(true);
              if (once) observer.disconnect();
            }
          }, 150);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [variant, once]);

  // scroll: reveal units in step with scroll position.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || variant !== "scroll" || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.85 - rect.top) / (vh * 0.45 + rect.height);
      setActive(Math.round(Math.min(1, Math.max(0, progress)) * total));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [variant, total, reduced]);

  const step = stagger ?? (by === "word" ? 80 : 25);
  const clampedDim = Math.min(1, Math.max(0, dim));
  let index = 0;
  const unitProps = (i: number): { className: string; style?: React.CSSProperties } =>
    variant === "blur"
      ? reduced
        ? {
            className: cn(
              "inline-block transition-opacity duration-200 ease-out",
              visible ? "opacity-100" : "opacity-0"
            ),
          }
        : {
            className: cn(
              "inline-block motion-reduce:animate-none",
              visible ? "animate-reveal-word" : "opacity-0"
            ),
            style: {
              animationDelay: `${i * step}ms`,
              animationTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
              ...(duration !== undefined
                ? ({ "--reveal-duration": `${duration}s` } as React.CSSProperties)
                : null),
            },
          }
      : {
          className:
            "inline-block transition-opacity duration-200 ease-out motion-reduce:transition-none",
          style: { opacity: reduced || i < active ? 1 : clampedDim },
        };

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-slot="text-reveal"
      data-variant={variant}
      className={className}
      style={style}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <React.Fragment key={w}>
            {by === "word" ? (
              <span {...unitProps(index++)}>{word}</span>
            ) : (
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, c) => (
                  <span key={c} {...unitProps(index++)}>
                    {char}
                  </span>
                ))}
              </span>
            )}
            {w < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
}

export { TextReveal };
export default TextReveal;
