'use client';

import {
  Bot,
  Code2,
  Home,
  LayoutTemplate,
  MousePointerClick,
  Type,
} from 'lucide-react';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { Dock, DockItem, DockSeparator } from '@/app/docs/dock/dock';
import { FlipWords } from '@/app/docs/flipwords/flipwords';
import { OrbitingSkills } from '@/app/docs/orbiting/orbiting';
import { SpotlightCard } from '@/app/docs/spotlightcard/spotlightcard';
import { NumberTicker } from '@/app/docs/ticker/ticker';
import { getComponentReference } from '@/lib/component-reference';
import { Tile } from './shared/tile';

const Letter = ({ text, bg, fg = '#fff' }: { text: string; bg: string; fg?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="5" fill={bg} />
    <text
      x="12"
      y="16.5"
      textAnchor="middle"
      fontSize="11"
      fontWeight="700"
      fill={fg}
    >
      {text}
    </text>
  </svg>
);

const ReactMark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(120 12 12)" />
  </svg>
);

const TailwindMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
  </svg>
);

const rings = [
  {
    duration: 26,
    skills: [
      { label: 'React', color: '#0ea5e9', icon: <ReactMark /> },
      { label: 'Tailwind CSS', color: '#06b6d4', icon: <TailwindMark /> },
    ],
  },
  {
    duration: 40,
    reverse: true,
    skills: [
      { label: 'TypeScript', icon: <Letter text="TS" bg="#3178c6" /> },
      { label: 'JavaScript', icon: <Letter text="JS" bg="#f7df1e" fg="#222" /> },
      { label: 'Next.js', icon: <Letter text="N" bg="#111" /> },
    ],
  },
];

/** Six real components under the hero, each with a link to its docs. */
export const Collage = ({ componentCount }: { componentCount: number }) => (
  <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
    <ul
      role="list"
      aria-label="Live components"
      className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6"
    >
    <Tile
      name="aurora"
      className="sm:col-span-2 lg:col-span-4"
      stageClassName="min-h-40 px-6 sm:min-h-52"
    >
      <p className="text-center text-4xl font-bold tracking-tight sm:text-6xl">
        <AuroraText>Hard to ignore</AuroraText>
      </p>
    </Tile>

    <Tile
      name="orbiting"
      className="lg:col-span-2 lg:row-span-2"
      stageClassName="p-4"
    >
      <OrbitingSkills
        label="Tools that work with Sera UI"
        center={<Code2 aria-hidden="true" />}
        rings={rings}
        className="max-w-80"
      />
    </Tile>

    <Tile
      name="flipwords"
      className="lg:col-span-2"
      stageClassName="px-6"
    >
      <p className="text-center text-2xl font-semibold leading-snug tracking-tight">
        Today you ship the
        <br />
        <FlipWords
          words={['landing page', 'pricing page', 'login screen', 'waitlist']}
          className="text-rose-600 dark:text-rose-400"
          duration={2400}
        />
      </p>
    </Tile>

    <Tile
      name="ticker"
      className="lg:col-span-2"
      stageClassName="flex-col gap-1 px-6"
    >
      <NumberTicker
        value={componentCount}
        className="text-6xl font-bold tracking-tight"
      />
      <p className="text-sm text-muted-foreground">free components</p>
    </Tile>

    <Tile
      name="spotlightcard"
      className="lg:col-span-2"
      stageClassName="p-4 pb-0"
    >
      <SpotlightCard color="#fb7185" reveal radius={12} className="size-full bg-background">
        <div className="flex min-h-36 flex-col justify-end p-5">
          <p className="font-semibold">Light that follows you</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Move your pointer over this card.
          </p>
        </div>
      </SpotlightCard>
    </Tile>

    <Tile
      name="dock"
      className="sm:col-span-2 lg:col-span-4"
      stageClassName="items-end px-4 pb-6 pt-16"
    >
      <Dock aria-label="Explore the docs" size={44} gap={6}>
        <DockItem label="All components" href="/docs">
          <Home />
        </DockItem>
        <DockItem label="Buttons" href={getComponentReference('button').href}>
          <MousePointerClick />
        </DockItem>
        <DockItem label="Text effects" href={getComponentReference('text').href}>
          <Type />
        </DockItem>
        <DockSeparator />
        <DockItem label="Sections" href={getComponentReference('hero').href}>
          <LayoutTemplate />
        </DockItem>
        <DockItem label="AI tools" href="/docs/ai">
          <Bot />
        </DockItem>
      </Dock>
    </Tile>
    </ul>
  </div>
);
