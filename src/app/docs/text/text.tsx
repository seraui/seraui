"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const effectClasses = {
  "slide-in": "animate-text-rise",
  "scale-in": "animate-text-scale-in",
  "blur-in": "animate-text-blur-in",
  bounce: "animate-text-bounce-in",
  "pop-in": "animate-text-pop-in",
  wave: "animate-text-wave",
} as const;

export type TextAnimationEffect = keyof typeof effectClasses;

export interface TextAnimationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  effect?: TextAnimationEffect;
  /** Animate each character or each word. */
  by?: "character" | "word";
  /** Delay between units, in milliseconds. Defaults to 40 for characters, 120 for words. */
  stagger?: number;
  /** Duration of one unit, in seconds. Each effect has its own default. */
  duration?: number;
  /** Delay before the first unit, in milliseconds. */
  delay?: number;
  /** Play once, or replay every time the text scrolls into view. */
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

function TextAnimation({
  text,
  effect = "slide-in",
  by = "character",
  stagger,
  duration,
  delay = 0,
  once = true,
  as: Tag = "p",
  className,
  style,
  ...props
}: TextAnimationProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  const loops = effect === "wave";

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [once]);

  const step = stagger ?? (by === "character" ? 40 : 120);
  const unitClass = cn(
    "inline-block",
    visible || loops ? effectClasses[effect] : "opacity-0",
    "motion-reduce:animate-none motion-reduce:opacity-100"
  );
  const unitStyle = (i: number): React.CSSProperties => ({
    animationDelay: `${delay + i * step}ms`,
    ...(duration !== undefined ? ({ "--ta-duration": `${duration}s` } as React.CSSProperties) : null),
  });

  const words = text.split(" ");
  let index = 0;

  return (
    <Tag
      // The tag type is a union, so the ref type is widened here.
      ref={ref as React.Ref<never>}
      data-slot="text-animation"
      className={className}
      style={style}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <React.Fragment key={w}>
            {by === "word" ? (
              <span className={unitClass} style={unitStyle(index++)}>
                {word}
              </span>
            ) : (
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, c) => (
                  <span key={c} className={unitClass} style={unitStyle(index++)}>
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

export { TextAnimation };
export default TextAnimation;
