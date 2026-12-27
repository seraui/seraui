'use client';

/**
 * PROTOTYPE, throwaway. Variant A, "Inset panel": a rounded panel holds the
 * nav and a centred hero. The halftone is dense at the top and dissolves
 * downwards. The framework row closes the panel; the collage follows it.
 */

import { Collage } from '../collage';
import {
  BrowseButton,
  CopyInstallButton,
  DotField,
  FloatingNav,
  FrameworkRow,
  Headline,
  In,
  NewBadge,
  type DotShape,
} from './shared';

// Dense at the top, gone by ~80% of the height, a touch heavier at the edges.
const shape: DotShape = (x, y, w, h) => {
  const v = Math.max(0, 1 - y / (h * 0.82));
  const edge = Math.abs(x / w - 0.5) * 2;
  return Math.pow(v, 1.6) * (0.55 + 0.45 * edge);
};

export const VariantA = ({ componentCount }: { componentCount: number }) => (
  <>
    <FloatingNav />
    <div className="p-2 sm:p-3">
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-b from-zinc-200/70 via-zinc-100/60 to-background ring-1 ring-black/[0.06] dark:from-zinc-800/80 dark:via-zinc-900/70 dark:to-background dark:ring-white/[0.08]"
      >
        <DotField shape={shape} maxRadius={3} className="-z-10 text-zinc-900/45 dark:text-zinc-100/40" />

        {/* Room for the fixed nav, which floats over the top of the panel. */}
        <div aria-hidden="true" className="h-20 sm:h-24" />

        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
          <In delay={0}>
            <NewBadge />
          </In>

          <Headline
            className="mt-8 text-[clamp(2.5rem,7.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            start={90}
          />

          <In
            as="p"
            delay={520}
            className="mt-7 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            {componentCount}+ animated components, text effects and page sections
            for shadcn/ui. Free and open source. One command installs the code,
            styled by your own theme.
          </In>

          <In delay={600} className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <BrowseButton />
            <CopyInstallButton />
          </In>

          <In delay={700} className="mt-20 sm:mt-28">
            <FrameworkRow />
          </In>
        </div>
      </section>
    </div>

    <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
      <Collage componentCount={componentCount} />
    </div>
  </>
);
