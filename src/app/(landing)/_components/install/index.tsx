'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AppNetwork } from './app-network';
import { ControlDemos, TimelineDemo } from './demos';
import { HalftoneBurst, WAVE_SPEED } from './halftone-burst';
import { InstallCommand } from './install-command';
import { ThemePicker } from './theme-picker';
import { Themed } from './themed';
import { type Theme, themes } from './themes';

/** How long each color stays before the next one spreads out, in ms. */
const CYCLE_INTERVAL = 4500;

const points = [
  {
    title: 'The CLI you already use',
    text: 'shadcn add installs the component and the packages it needs.',
  },
  {
    title: 'Your theme, from the start',
    text: 'Components read your shadcn variables, in light and dark mode.',
  },
  {
    title: 'You own the code',
    text: 'The files are copied into your project. Change anything.',
  },
];

const center = (el: Element) => {
  const box = el.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};

/**
 * Live components around one app. A theme spreads out from the middle and recolors them.
 * The themes take turns while the section is in view, until the visitor picks one.
 */
export const Install = () => {
  const [theme, setTheme] = useState(themes[0]);
  const [picked, setPicked] = useState(false);
  const [inView, setInView] = useState(false);
  // The pointer or keyboard focus is on the picker, so the selection must hold still.
  const [choosing, setChoosing] = useState(false);
  // The theme each group shows. It changes when the wave reaches the group.
  const [left, setLeft] = useState(theme);
  const [middle, setMiddle] = useState(theme);
  const [right, setRight] = useState(theme);
  const leftRef = useRef<HTMLDivElement>(null);
  const middleRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const spread = useCallback((next: Theme) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTheme(next);
    setMiddle(next);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const recolor = (el: Element | null, set: (theme: Theme) => void) => {
      if (still || !el || !middleRef.current) return set(next);
      const from = center(middleRef.current);
      const to = center(el);
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      timers.current.push(
        window.setTimeout(() => set(next), (distance / WAVE_SPEED) * 1000)
      );
    };
    recolor(leftRef.current, setLeft);
    recolor(rightRef.current, setRight);
  }, []);

  useEffect(() => {
    if (!middleRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      // The same line that opens the halftone burst, so the first color is seen first.
      { rootMargin: '0px 0px -50% 0px' }
    );
    observer.observe(middleRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (picked || choosing || !inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const id = window.setInterval(() => {
      if (document.hidden || reduced.matches) return;
      spread(themes[(themes.indexOf(theme) + 1) % themes.length]);
    }, CYCLE_INTERVAL);
    return () => clearInterval(id);
  }, [theme, picked, choosing, inView, spread]);

  const pick = (next: Theme) => {
    setPicked(true);
    spread(next);
  };

  return (
    <section
      id="install"
      aria-labelledby="install-title"
      className="relative isolate scroll-mt-14 overflow-hidden py-16 sm:py-24"
    >
      <HalftoneBurst theme={theme} />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          data-clear
          className="mx-auto flex w-fit max-w-full flex-col items-center text-center"
        >
          <h2
            id="install-title"
            className="text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            Install in one command
          </h2>
          <InstallCommand name="network" className="mt-7" />
        </div>

        <div className="mt-4 grid items-center gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-[1fr_minmax(0,29rem)_1fr] lg:gap-y-6 xl:grid-cols-[1fr_minmax(0,38rem)_1fr]">
          <Themed
            ref={middleRef}
            data-hub
            theme={middle}
            className="-mx-3 md:col-span-2 md:mx-auto md:w-full md:max-w-[38rem] lg:order-2 lg:col-span-1"
          >
            <AppNetwork />
          </Themed>
          <div
            data-clear
            onMouseEnter={() => setChoosing(true)}
            onMouseLeave={() => setChoosing(false)}
            onFocus={() => setChoosing(true)}
            onBlur={() => setChoosing(false)}
            className="mx-auto flex w-fit flex-col items-center md:col-span-2 lg:order-4 lg:col-span-3"
          >
            <p className="font-medium">It arrives in your colors. Pick one.</p>
            <ThemePicker theme={theme} onPick={pick} className="mt-2" />
          </div>
          <Themed ref={leftRef} data-clear theme={left} className="lg:order-1">
            <ControlDemos />
          </Themed>
          <Themed
            ref={rightRef}
            data-clear
            theme={right}
            className="lg:order-3 lg:justify-self-end"
          >
            <TimelineDemo />
          </Themed>
        </div>

        <dl className="mt-14 grid gap-x-10 gap-y-6 border-t pt-6 text-sm md:grid-cols-3">
          {points.map((point) => (
            <div key={point.title}>
              <dt className="font-medium">{point.title}</dt>
              <dd className="mt-1 text-pretty text-muted-foreground">
                {point.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
