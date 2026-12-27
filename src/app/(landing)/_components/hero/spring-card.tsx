'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type PointerEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { BRAND, INK, PAPER, ROSE } from './constants';

const [VIOLET] = BRAND;

/** When the curve first draws, in ms: after the headline's entrance. */
const FIRST_PLAY = 1100;
/** How long one drawing takes, in seconds. */
const DURATION = 1.1;

/* The plot, in viewBox units. The spring climbs from FLOOR, overshoots TARGET and settles on it. */
const WIDTH = 120;
const HEIGHT = 80;
const LEFT = 12;
const RIGHT = 108;
const FLOOR = 64;
const TARGET = 26;
const STEPS = 48;

const spring = (t: number) => 1 - Math.exp(-5.5 * t) * Math.cos(15 * t);

const xs = Array.from({ length: STEPS + 1 }, (_, i) => LEFT + (i / STEPS) * (RIGHT - LEFT));
const ys = xs.map((_, i) => FLOOR - spring(i / STEPS) * (FLOOR - TARGET));
const CURVE = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join('');

/** Finished until the first play, so the card is complete without JavaScript or motion. */
const Plot = ({ playing }: { playing: boolean }) => {
  const clipId = useId();
  const transition = { duration: DURATION, ease: 'linear' as const };
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block size-full" fill="none">
      <path
        d={`M${LEFT} ${TARGET}H${RIGHT}M${LEFT} ${FLOOR}H${RIGHT}`}
        stroke={INK}
        strokeOpacity="0.18"
        strokeWidth="2"
        strokeDasharray="3 5"
      />
      <path d={CURVE} stroke={VIOLET} strokeOpacity="0.22" strokeWidth="5" strokeLinecap="round" />
      <clipPath id={clipId}>
        <motion.rect
          height={HEIGHT}
          initial={{ width: playing ? LEFT : WIDTH }}
          animate={{ width: playing ? RIGHT : WIDTH }}
          transition={transition}
        />
      </clipPath>
      <path
        d={CURVE}
        clipPath={`url(#${clipId})`}
        stroke={VIOLET}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.circle
        r="8"
        fill={ROSE}
        stroke={PAPER}
        strokeWidth="3"
        initial={playing ? { cx: xs[0], cy: ys[0] } : { cx: xs[STEPS], cy: ys[STEPS] }}
        animate={playing ? { cx: xs, cy: ys } : undefined}
        transition={transition}
      />
    </svg>
  );
};

/**
 * Follows its children with a small motion-editor card that draws a spring curve: once after the
 * headline's entrance, then on each hover or tap of the children or the card.
 */
export const SpringCard = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion();
  const [plays, setPlays] = useState(0);
  const busyUntil = useRef(0);

  const play = () => {
    // A drawing always finishes. Restarting it halfway would make the ball jump back.
    if (performance.now() < busyUntil.current) return;
    busyUntil.current = performance.now() + DURATION * 1000;
    setPlays((n) => n + 1);
  };

  useEffect(() => {
    const timer = setTimeout(play, FIRST_PLAY);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span
      className="inline-block"
      onPointerEnter={(e: PointerEvent) => e.pointerType === 'mouse' && play()}
      onPointerUp={(e: PointerEvent) => e.pointerType !== 'mouse' && play()}
    >
      {children}
      <span
        className="ml-[0.16em] inline-block h-[0.74em] w-[1.11em] rotate-6 overflow-hidden rounded-[0.12em] align-[-0.02em] shadow-[0_0.02em_0.04em_rgb(0_0_0/0.14),0_0.08em_0.18em_rgb(0_0_0/0.18)] ring-1 ring-black/10"
        style={{ background: PAPER }}
      >
        <Plot key={reduceMotion ? 0 : plays} playing={!reduceMotion && plays > 0} />
      </span>
    </span>
  );
};
