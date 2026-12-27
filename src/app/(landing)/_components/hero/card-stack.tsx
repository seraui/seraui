'use client';

import { motion, type Transition, useReducedMotion } from 'motion/react';
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { BLUSH, BRAND, PAPER, ROSE } from './constants';

const [VIOLET, , , BLUE] = BRAND;

/** Loose, so the cards overshoot on the way up. */
const JUMP: Transition = { type: 'spring', stiffness: 420, damping: 13, mass: 0.8 };
const SETTLE: Transition = { type: 'spring', stiffness: 380, damping: 26, mass: 0.8 };
/** How long a tap keeps the cards up, in ms. */
const TAP_HOLD = 700;

/* The cards are sized in em, so they scale with the headline. */

const ChartFace = () => (
  <span
    className="flex size-full items-end justify-center gap-[0.045em] pb-[0.13em]"
    style={{ background: ROSE }}
  >
    {[0.18, 0.32, 0.25, 0.44].map((height) => (
      <span
        key={height}
        className="w-[0.075em] rounded-[0.02em]"
        style={{ height: `${height}em`, background: BLUSH }}
      />
    ))}
  </span>
);

const SwitchFace = () => (
  <span
    className="flex size-full flex-col items-center justify-center gap-[0.08em]"
    style={{ background: PAPER }}
  >
    <span
      className="flex h-[0.22em] w-[0.38em] items-center justify-end rounded-full p-[0.03em]"
      style={{ background: VIOLET }}
    >
      <span className="aspect-square h-full rounded-full bg-white shadow-sm" />
    </span>
    <span className="h-[0.04em] w-[0.34em] rounded-full bg-zinc-900/25" />
  </span>
);

const ButtonFace = () => (
  <span
    className="flex size-full items-center justify-center"
    style={{ background: `linear-gradient(150deg, ${VIOLET}, ${BLUE})` }}
  >
    <span className="flex h-[0.2em] w-[74%] items-center justify-center rounded-full bg-white shadow-[0_0.03em_0.06em_rgb(0_0_0/0.25)]">
      <span className="h-[0.045em] w-1/2 rounded-full bg-zinc-900" />
    </span>
  </span>
);

type Pose = { x: string; y: string; rotate: number };

/** Left to right. The middle card is on top and jumps first; `delay` is in seconds. */
const CARDS: { name: string; face: ReactNode; rest: Pose; up: Pose; zIndex: number; delay: number }[] = [
  {
    name: 'chart',
    face: <ChartFace />,
    rest: { x: '-0.24em', y: '0.03em', rotate: -12 },
    up: { x: '-0.38em', y: '-0.1em', rotate: -18 },
    zIndex: 1,
    delay: 0.04,
  },
  {
    name: 'switch',
    face: <SwitchFace />,
    rest: { x: '0em', y: '-0.02em', rotate: 0 },
    up: { x: '0em', y: '-0.3em', rotate: 0 },
    zIndex: 3,
    delay: 0,
  },
  {
    name: 'button',
    face: <ButtonFace />,
    rest: { x: '0.24em', y: '0.03em', rotate: 12 },
    up: { x: '0.38em', y: '-0.1em', rotate: 18 },
    zIndex: 2,
    delay: 0.07,
  },
];

/** Three miniature components, fanned like a hand of cards. They spring up on hover or tap. */
export const CardStack = () => {
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();
  const tapTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(tapTimer.current), []);

  const up = active && !reduceMotion;
  const hover = (next: boolean) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(next);
  };
  const tap = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    clearTimeout(tapTimer.current);
    setActive(true);
    tapTimer.current = setTimeout(() => setActive(false), TAP_HOLD);
  };

  return (
    <span
      className="relative mx-[0.06em] inline-block h-[0.9em] w-[1.16em] align-[-0.1em]"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onPointerUp={tap}
    >
      {CARDS.map(({ name, face, rest, up: raised, zIndex, delay }) => (
        // The cards ignore the pointer, so moving out from under it can't end the hover.
        <motion.span
          key={name}
          className="pointer-events-none absolute left-1/2 top-1/2 -ml-[0.29em] -mt-[0.37em] block h-[0.74em] w-[0.58em] overflow-hidden rounded-[0.12em] shadow-[0_0.02em_0.04em_rgb(0_0_0/0.14),0_0.08em_0.18em_rgb(0_0_0/0.18)] ring-1 ring-black/10"
          style={{ zIndex }}
          initial={false}
          animate={up ? raised : rest}
          transition={up ? { ...JUMP, delay } : SETTLE}
        >
          {face}
        </motion.span>
      ))}
    </span>
  );
};
