'use client';

import { CurvedText } from '@/app/docs/curved-text/curved-text';
import { FallingGlitch } from '@/app/docs/falling-glitch/falling-glitch';
import { GlowLine } from '@/app/docs/glowline/glowline';
import { InfiniteGrid } from '@/app/docs/infinite-grid/infinite-grid';
import { MovingGrid } from '@/app/docs/moving-grid/moving-grid';
import { SparklesText } from '@/app/docs/sparklestext/sparklestext';
import { TextHighlighter } from '@/app/docs/text-highlighter/text-highlighter';
import { TextReveal } from '@/app/docs/textreveal/textreveal';
import { Section, SectionHeader } from './section';
import { Tile } from './tile';

/** Small abstract posters, drawn in code so the page loads no pictures for them. */
const poster = (title: string, background: string, shapes: string) => ({
  title,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 232"><rect width="176" height="232" fill="${background}"/>${shapes}</svg>`
  )}`,
});

const posters = [
  poster('Sunrise', '#fda4af', '<circle cx="88" cy="232" r="84" fill="#e11d48"/><circle cx="88" cy="232" r="52" fill="#fff1f2"/>'),
  poster('Steps', '#18181b', '<path d="M0 232V174H44V116H88V58H132V0H176V232Z" fill="#f43f5e"/>'),
  poster('Eclipse', '#1d4ed8', '<circle cx="88" cy="116" r="60" fill="#bfdbfe"/><circle cx="112" cy="96" r="60" fill="#1d4ed8"/>'),
  poster('Petals', '#fef3c7', '<g fill="#f97316"><path d="M88 116A58 58 0 0 1 88 0A58 58 0 0 1 88 116"/><path d="M88 232A58 58 0 0 1 88 116A58 58 0 0 1 88 232" fill="#e11d48"/></g>'),
  poster('Waves', '#0f766e', '<g fill="none" stroke="#99f6e4" stroke-width="10"><path d="M-10 60q49-48 98 0t98 0"/><path d="M-10 116q49-48 98 0t98 0"/><path d="M-10 172q49-48 98 0t98 0"/></g>'),
  poster('Quarter', '#e4e4e7', '<path d="M0 0H176A176 176 0 0 1 0 176Z" fill="#18181b"/><circle cx="136" cy="192" r="20" fill="#f43f5e"/>'),
  poster('Beams', '#6d28d9', '<path d="M0 232L176 0V60L46 232Z" fill="#ddd6fe"/><path d="M92 232L176 120V180L138 232Z" fill="#f0abfc"/>'),
  poster('Target', '#fff7ed', '<circle cx="88" cy="116" r="72" fill="#f97316"/><circle cx="88" cy="116" r="48" fill="#fff7ed"/><circle cx="88" cy="116" r="24" fill="#18181b"/>'),
  poster('Tiles', '#bae6fd', '<path d="M0 0H88V116H0Z" fill="#0369a1"/><path d="M88 116H176V232A88 116 0 0 1 88 116Z" fill="#f43f5e"/><circle cx="132" cy="58" r="30" fill="#fff"/>'),
];

export const Effects = () => (
  <Section id="effects">
    <SectionHeader
      id="effects"
      title="Effects that earn a second look"
      description="Text effects and backgrounds for the parts of a page people remember. Every one below is live."
    />

    <ul
      role="list"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      <Tile
        name="Infinite Grid"
        href="/docs/infinite-grid"
        className="col-span-2 lg:row-span-2"
        stageClassName="min-h-80"
      >
        {/* pan-y: a vertical swipe on a phone still scrolls the page. */}
        <InfiniteGrid
          items={posters}
          cardWidth={176}
          cardHeight={232}
          label="Draggable poster grid"
          className="absolute inset-0 touch-pan-y rounded-none focus-visible:ring-inset"
        />
      </Tile>

      <Tile
        name="Curved Text"
        href="/docs/curved-text"
        className="col-span-2"
      >
        <CurvedText
          text="Drag me, throw me, make me yours."
          fontSize={40}
          curveHeight={44}
          height={176}
        />
      </Tile>

      <Tile name="Sparkles Text" href="/docs/sparklestext">
        <SparklesText
          as="p"
          colors={['#fbbf24', '#f97316']}
          className="text-2xl font-bold sm:text-4xl tracking-tight"
        >
          Starship
        </SparklesText>
      </Tile>

      <Tile
        name="Glow Line"
        href="/docs/glowline"
        stageClassName="bg-zinc-950"
      >
        <GlowLine position="30%" color="#3b82f6" animation="sweep" thickness={2} />
        <GlowLine position="50%" color="#f43f5e" animation="pulse" thickness={2} />
        <GlowLine position="70%" color="#a855f7" animation="sweep" thickness={2} />
      </Tile>

      <Tile name="Text Reveal" href="/docs/textreveal" stageClassName="px-4">
        <TextReveal
          text="Words that arrive one at a time, right when you scroll to them."
          once={false}
          className="text-balance text-center text-base font-semibold leading-snug sm:text-lg"
        />
      </Tile>

      <Tile
        name="Text Highlighter"
        href="/docs/text-highlighter"
        stageClassName="px-4"
      >
        <p className="text-balance text-center text-base font-medium leading-relaxed sm:text-lg">
          Point at{' '}
          <TextHighlighter
            once={false}
            color="#fde047"
            highlightClassName="rounded px-1 text-zinc-950"
            className="font-semibold"
          >
            the part
          </TextHighlighter>{' '}
          that{' '}
          <TextHighlighter
            once={false}
            delay={300}
            variant="underline"
            color="#f43f5e"
            className="font-semibold"
          >
            matters
          </TextHighlighter>
        </p>
      </Tile>

      <Tile name="Moving Grid" href="/docs/moving-grid">
        <MovingGrid
          cellSize={28}
          glow="#f43f5e"
          className="absolute inset-0 bg-card"
        >
          <p className="text-xl font-semibold tracking-tight">Always drifting</p>
        </MovingGrid>
      </Tile>

      <Tile name="Falling Glitch" href="/docs/falling-glitch">
        <FallingGlitch className="absolute inset-0" fontSize={12}>
          <p className="text-2xl font-bold sm:text-3xl tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Sera UI
          </p>
        </FallingGlitch>
      </Tile>
    </ul>
  </Section>
);
