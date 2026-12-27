'use client';

import { CurvedText } from '@/app/docs/curved-text/curved-text';
import { FallingGlitch } from '@/app/docs/falling-glitch/falling-glitch';
import { GlowLine } from '@/app/docs/glowline/glowline';
import { InfiniteGrid } from '@/app/docs/infinite-grid/infinite-grid';
import { MovingGrid } from '@/app/docs/moving-grid/moving-grid';
import { SparklesText } from '@/app/docs/sparklestext/sparklestext';
import { TextHighlighter } from '@/app/docs/text-highlighter/text-highlighter';
import { TextReveal } from '@/app/docs/textreveal/textreveal';
import { BRAND, PALE_LILAC, ROSE } from '../hero/constants';
import { Tile } from '../shared/tile';
import { floor, posters } from './data';

const [VIOLET, LILAC, SKY, BLUE] = BRAND;

export const InfiniteGridTile = () => (
  <Tile
    name="infinite-grid"
    className="col-span-2 lg:col-span-7 lg:row-span-2"
    stageClassName="min-h-96"
  >
    <InfiniteGrid
      items={posters}
      cardWidth={184}
      cardHeight={244}
      gap={8}
      label="Draggable poster grid"
      className="peer absolute -inset-x-16 -inset-y-20 h-auto w-auto touch-pan-y rounded-none focus-visible:ring-0"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-t-2xl ring-inset ring-ring peer-focus-visible:ring-[3px]"
    />
  </Tile>
);

export const CurvedTextTile = () => (
  <Tile
    name="curved-text"
    className="col-span-2 border-transparent text-zinc-900 lg:col-span-5"
    style={{ background: PALE_LILAC }}
  >
    <CurvedText
      text="Drag me, throw me"
      separator="  •  "
      fontSize={60}
      curveHeight={56}
      height={232}
      className="text-inherit tracking-tight"
    />
  </Tile>
);

export const GlowLineTile = () => (
  <Tile
    name="glowline"
    className="border-white/10 bg-zinc-950 text-white lg:col-span-5"
    stageClassName="lg:min-h-58"
  >
    {floor.map((line) => (
      <GlowLine key={line.position} {...line} />
    ))}
  </Tile>
);

export const SparklesTextTile = () => (
  <Tile name="sparklestext" className="lg:col-span-5">
    <SparklesText
      as="p"
      colors={[VIOLET, LILAC, ROSE]}
      sparkleCount={9}
      sparkleSize={18}
      className="text-5xl font-semibold tracking-[-0.05em] sm:text-7xl lg:text-8xl"
    >
      Shiny
    </SparklesText>
  </Tile>
);

export const TextRevealTile = () => (
  <Tile
    name="textreveal"
    className="col-span-2 lg:col-span-7"
    stageClassName="min-h-56 items-end justify-start px-4 pt-8 pb-3 sm:min-h-64"
  >
    <TextReveal
      text="Words that arrive one at a time, right when you scroll to them."
      once={false}
      className="max-w-xl text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[2.75rem]"
    />
  </Tile>
);

export const TextHighlighterTile = () => (
  <Tile
    name="text-highlighter"
    className="col-span-2 lg:col-span-4"
    stageClassName="min-h-52 px-4"
  >
    <p className="text-center text-3xl font-semibold leading-tight tracking-[-0.035em]">
      Point at{' '}
      <TextHighlighter
        once={false}
        color={PALE_LILAC}
        highlightClassName="rounded-md px-1.5 text-zinc-900"
      >
        the part
      </TextHighlighter>
      <br />
      that{' '}
      <TextHighlighter
        once={false}
        delay={300}
        variant="underline"
        color={ROSE}
      >
        matters
      </TextHighlighter>
    </p>
  </Tile>
);

export const MovingGridTile = () => (
  <Tile
    name="moving-grid"
    className="col-span-2 sm:col-span-1 lg:col-span-4"
    stageClassName="min-h-52"
  >
    <MovingGrid
      cellSize={32}
      glow={VIOLET}
      className="absolute inset-0 bg-card"
    >
      <p className="text-3xl font-semibold tracking-[-0.035em]">Always drifting</p>
    </MovingGrid>
  </Tile>
);

export const FallingGlitchTile = () => (
  <Tile
    name="falling-glitch"
    className="col-span-2 border-white/10 bg-[#080a12] text-white sm:col-span-1 lg:col-span-4"
    stageClassName="min-h-52"
  >
    <FallingGlitch
      className="absolute inset-0"
      fontSize={12}
      colors={[VIOLET, LILAC, SKY, BLUE, ROSE]}
    >
      <p className="bg-[radial-gradient(closest-side,#080a12_45%,transparent)] px-16 py-12 text-3xl font-semibold tracking-[-0.035em]">
        Sera UI
      </p>
    </FallingGlitch>
  </Tile>
);
