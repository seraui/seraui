'use client';

import { CurvedText } from '@/app/docs/curved-text/curved-text';
import { FallingGlitch } from '@/app/docs/falling-glitch/falling-glitch';
import { GlowLine } from '@/app/docs/glowline/glowline';
import { InfiniteGrid } from '@/app/docs/infinite-grid/infinite-grid';
import { MovingGrid } from '@/app/docs/moving-grid/moving-grid';
import { SparklesText } from '@/app/docs/sparklestext/sparklestext';
import { TextHighlighter } from '@/app/docs/text-highlighter/text-highlighter';
import { TextReveal } from '@/app/docs/textreveal/textreveal';
import { BRAND } from './hero/constants';
import { Section } from './shared/section';
import { Tile } from './shared/tile';

const [VIOLET, LILAC, SKY, BLUE] = BRAND;
/** The collage's rose. With the brand colours, ink and paper, these are the section's only colours. */
const ROSE = '#d9434d';
const INK = '#18181b';
const PAPER = '#f5f2ec';
const PALE_LILAC = '#dccfff';
const BLUSH = '#f6cfcd';

/** Small abstract posters, drawn in code so the page loads no pictures for them. */
const poster = (title: string, background: string, shapes: string) => ({
  title,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 232"><rect width="176" height="232" fill="${background}"/>${shapes}</svg>`
  )}`,
});

/** Dots that shrink towards the top, like the halftone in the hero. */
const halftone = Array.from({ length: 11 * 8 }, (_, i) => {
  const row = Math.floor(i / 8);
  return `<circle cx="${11 + (i % 8) * 22}" cy="${6 + row * 22}" r="${1 + row}"/>`;
}).join('');

const posters = [
  poster('Sunrise', BLUSH, `<circle cx="88" cy="232" r="84" fill="${ROSE}"/><circle cx="88" cy="232" r="48" fill="${PAPER}"/>`),
  poster('Steps', INK, `<path d="M0 232V174H44V116H88V58H132V0H176V232Z" fill="${VIOLET}"/>`),
  poster('Eclipse', PALE_LILAC, `<circle cx="88" cy="116" r="60" fill="${INK}"/><circle cx="112" cy="96" r="60" fill="${PALE_LILAC}"/>`),
  poster('Petals', PAPER, `<path d="M88 116A58 58 0 0 1 88 0A58 58 0 0 1 88 116" fill="${VIOLET}"/><path d="M88 232A58 58 0 0 1 88 116A58 58 0 0 1 88 232" fill="${ROSE}"/>`),
  poster('Waves', VIOLET, `<g fill="none" stroke="${PALE_LILAC}" stroke-width="10"><path d="M-10 60q49-48 98 0t98 0"/><path d="M-10 116q49-48 98 0t98 0"/><path d="M-10 172q49-48 98 0t98 0"/></g>`),
  poster('Quarter', PAPER, `<path d="M0 0H176A176 176 0 0 1 0 176Z" fill="${INK}"/><circle cx="136" cy="192" r="20" fill="${ROSE}"/>`),
  poster('Halftone', ROSE, `<g fill="${BLUSH}">${halftone}</g>`),
  poster('Target', PALE_LILAC, `<circle cx="88" cy="116" r="72" fill="${VIOLET}"/><circle cx="88" cy="116" r="48" fill="${PAPER}"/><circle cx="88" cy="116" r="24" fill="${INK}"/>`),
  poster('Tiles', PAPER, `<path d="M0 0H88V116H0Z" fill="${INK}"/><path d="M88 116H176V232A88 116 0 0 1 88 116Z" fill="${BLUE}"/><circle cx="132" cy="58" r="30" fill="${ROSE}"/>`),
];

/** Lines that spread out and brighten towards the viewer, so they read as a lit floor. */
const floor = [
  { position: '38%', color: LILAC, thickness: 1, glow: 1, animation: 'sweep' },
  { position: '45%', color: VIOLET, thickness: 1, glow: 0.35 },
  { position: '55%', color: VIOLET, thickness: 1, glow: 0.5 },
  { position: '67%', color: VIOLET, thickness: 2, glow: 0.6 },
  { position: '82%', color: BLUE, thickness: 3, glow: 0.8, animation: 'pulse' },
] as const;

export const Effects = () => (
  <Section
    id="effects"
    title="Effects that earn a second look"
    description="Text effects and backgrounds for the parts of a page people remember. Every one below is live."
  >
    <ul
      role="list"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12"
    >
      <Tile
        name="infinite-grid"
        className="col-span-2 lg:col-span-7 lg:row-span-2"
        stageClassName="min-h-96"
      >
        {/* Bigger than the stage, so posters run off every edge and invite a drag.
            pan-y: a vertical swipe on a phone still scrolls the page. */}
        <InfiniteGrid
          items={posters}
          cardWidth={184}
          cardHeight={244}
          gap={8}
          label="Draggable poster grid"
          className="peer absolute -inset-x-16 -inset-y-20 h-auto w-auto touch-pan-y rounded-none focus-visible:ring-0"
        />
        {/* The grid's own focus ring would be cut off with its edges. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-2xl ring-inset ring-ring peer-focus-visible:ring-[3px]"
        />
      </Tile>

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

      <Tile
        name="glowline"
        className="border-white/10 bg-zinc-950 text-white lg:col-span-5"
        stageClassName="lg:min-h-58"
      >
        {floor.map((line) => (
          <GlowLine key={line.position} {...line} />
        ))}
      </Tile>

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
          {/* A soft dark patch keeps the words readable over the characters. */}
          <p className="bg-[radial-gradient(closest-side,#080a12_45%,transparent)] px-16 py-12 text-3xl font-semibold tracking-[-0.035em]">
            Sera UI
          </p>
        </FallingGlitch>
      </Tile>
    </ul>
  </Section>
);
