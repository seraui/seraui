"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

/**
 * Animates an element's height via the Web Animations API when `trigger` changes,
 * reading layout once per discrete update without ResizeObserver or per-frame React state.
 */
export function useAnimateHeightOnUpdate(
  ref: RefObject<HTMLElement | null>,
  trigger: unknown
) {
  const lastHeightRef = useRef<number | null>(null);
  const animationRef = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    animationRef.current?.cancel();
    animationRef.current = null;

    const nextHeight = el.getBoundingClientRect().height;
    const prevHeight = lastHeightRef.current;
    lastHeightRef.current = nextHeight;

    if (
      prevHeight === null ||
      Math.abs(prevHeight - nextHeight) <= 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const anim = el.animate(
      [{ height: `${prevHeight}px` }, { height: `${nextHeight}px` }],
      {
        duration: 220,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );
    animationRef.current = anim;
    anim.onfinish = () => {
      if (animationRef.current === anim) animationRef.current = null;
    };
    anim.oncancel = () => {
      if (animationRef.current === anim) animationRef.current = null;
    };
  }, [ref, trigger]);
}
