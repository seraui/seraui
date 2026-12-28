'use client';

import { BrowseButton, CopyInstallButton } from './actions';
import { DotField } from './dot-field';
import { EntranceStyles, In } from './entrance';
import { FrameworkRow } from './framework-row';
import { Headline } from './headline';
import { NewBadge } from './new-badge';

const TITLE_ID = 'hero-title';

export const Hero = () => (
  <>
    <EntranceStyles />
    <div className="p-2 sm:p-3 max-w-[2560px]">
      <section
        aria-labelledby={TITLE_ID}
        className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-b from-zinc-200/70 via-zinc-100/60 to-background ring-1 ring-black/[0.06] dark:from-zinc-800/80 dark:via-zinc-900/70 dark:to-background dark:ring-white/[0.08]"
      >
        <DotField className="-z-10 text-zinc-900/20 dark:text-zinc-100/18" />

        {/* Room for the site header, which floats over the top of the panel. */}
        <div aria-hidden="true" className="h-20 sm:h-24" />

        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
          <In delay={0}>
            <NewBadge />
          </In>

          <Headline id={TITLE_ID} />

          <In
            as="p"
            delay={520}
            className="mt-7 max-w-xl text-pretty text-base text-muted-foreground [text-shadow:0_0_3px_var(--background),0_0_6px_var(--background),0_0_12px_var(--background)] sm:text-lg"
          >
            Animated components, text effects and ready-made page sections for
            shadcn/ui. One command installs the code into your project, styled
            by your own theme.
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
  </>
);
