'use client';

import {
  ArrowUpRight,
  Bot,
  CreditCard,
  Home,
  LayoutTemplate,
  LogIn,
  MousePointerClick,
  Search,
  Type,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Dock, DockItem, DockSeparator } from '@/app/docs/dock/dock';
import { FlipWords } from '@/app/docs/flipwords/flipwords';
import { LightCurtainText } from '@/app/docs/light-curtain-text/light-curtain-text';
import { OrbitingSkills } from '@/app/docs/orbiting/orbiting';
import { SpotlightCard } from '@/app/docs/spotlightcard/spotlightcard';
import { NumberTicker } from '@/app/docs/ticker/ticker';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';
import { BRAND } from '../hero/constants';
import { OnScreen } from '../shared/on-screen';
import { HalftoneRose } from './halftone-rose';

/** The logo's violet. The only other colour on the sheet is the halftone rose's own. */
const VIOLET = BRAND[0];
/** A touch darker, so small white text on it passes AA contrast (4.7:1). */
const VIOLET_FILL = `color-mix(in srgb, ${VIOLET} 96%, black)`;

const words = ['landing page', 'pricing page', 'login screen', 'waitlist'];

const Logo = ({ src }: { src: string }) => (
  <Image src={`/logos/orbits/${src}.svg`} alt="" width={32} height={32} unoptimized className="size-full" />
);

const rings = [
  {
    duration: 32,
    skills: [
      { label: 'React', icon: <Logo src="react-light" /> },
      { label: 'Tailwind CSS', icon: <Logo src="tailwind" /> },
    ],
  },
  {
    duration: 48,
    reverse: true,
    skills: [
      { label: 'TypeScript', icon: <Logo src="typescript" /> },
      { label: 'Next.js', icon: <Logo src="nextjs" /> },
      { label: 'Vite', icon: <Logo src="vite" /> },
    ],
  },
];

type CellProps = {
  name: RegistryName;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** A live component with a link to its docs. The component stays usable, so only the title is a link. */
const Cell = ({ name, className, style, children }: CellProps) => {
  const { href, title } = getComponentReference(name);
  return (
    <li className={cn('relative isolate min-w-0 overflow-hidden bg-background', className)} style={style}>
      <OnScreen className="size-full">{children}</OnScreen>
      <Link
        href={href}
        className="group absolute left-5 top-5 z-10 inline-flex items-center gap-1 rounded-sm text-sm font-medium outline-none after:absolute after:-inset-3 focus-visible:ring-2 focus-visible:ring-current sm:left-8 sm:top-7"
      >
        <span className="underline decoration-transparent underline-offset-4 transition-colors duration-150 [@media(hover:hover)]:group-hover:decoration-current">
          {title}
        </span>
        <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-50" />
      </Link>
    </li>
  );
};

const docs: { label: string; name: RegistryName; icon: React.ReactNode }[] = [
  { label: 'Buttons', name: 'button', icon: <MousePointerClick /> },
  { label: 'Text effects', name: 'text', icon: <Type /> },
  { label: 'Search', name: 'search', icon: <Search /> },
  { label: 'Hero sections', name: 'hero', icon: <LayoutTemplate /> },
  { label: 'Pricing', name: 'pricing', icon: <CreditCard /> },
  { label: 'Login', name: 'login', icon: <LogIn /> },
];

const DocsDock = ({ size, count, className }: { size: number; count: number; className?: string }) => (
  <Dock
    aria-label="Explore the docs"
    size={size}
    gap={4}
    className={cn('bg-card ring-1 ring-foreground/10', className)}
  >
    <DockItem label="All components" href="/docs">
      <Home />
    </DockItem>
    {docs.slice(0, count).map(({ label, name, icon }) => (
      <DockItem key={name} label={label} href={getComponentReference(name).href}>
        {icon}
      </DockItem>
    ))}
    <DockSeparator />
    <DockItem label="AI tools" href="/docs/ai">
      <Bot />
    </DockItem>
  </Dock>
);

/**
 * One printed sheet, not a set of cards: hairlines instead of gaps, neutral ink, the
 * hero's halftone and rose, and the logo's violet. Same width and corners as the hero.
 */
export const Collage = ({ componentCount }: { componentCount: number }) => (
  <div className="p-2 pb-14 sm:p-3 sm:pb-20">
    <ul
      role="list"
      aria-label="Live components"
      className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-border ring-1 ring-border lg:grid-cols-12"
    >
      <Cell name="light-curtain-text" className="h-[30rem] sm:h-[32rem] lg:col-span-12">
        <HalftoneRose className="pointer-events-none absolute -right-16 top-14 -z-10 size-[19rem] text-[#d9434d] dark:text-[#ee7f84] sm:-right-20 sm:-top-8 sm:size-[32rem] xl:-top-28 xl:size-[46rem]" />
        <div className="flex size-full items-end px-5 pb-3 sm:px-8 sm:pb-4">
          <div className="text-[clamp(4.25rem,12.5vw,12rem)] font-semibold leading-[0.84] tracking-[-0.06em]">
            {/* The margin leaves room for the "g". */}
            <LightCurtainText className="mb-[0.2em]">{'Hard to\nignore'}</LightCurtainText>
          </div>
        </div>
      </Cell>

      <Cell name="orbiting" className="h-[26rem] sm:h-[34rem] lg:col-span-5 lg:row-span-2">
        <div className="flex size-full items-center justify-center px-4 pt-8">
          <OrbitingSkills
            label="Tools that work with Sera UI"
            center={
              <Image src="/logo.svg" alt="" width={96} height={96} unoptimized className="size-full rounded-[24%]" />
            }
            rings={rings}
            className="max-w-[21rem] sm:max-w-[29rem] [&_[data-slot=orbiting-center]]:size-[19cqw] [&_[data-slot=orbiting-center]]:border-0 [&_[data-slot=orbiting-center]]:bg-transparent [&_[data-slot=orbiting-center]]:p-0 [&_[data-slot=orbiting-center]]:shadow-none [&_[data-slot=orbiting-skill]]:bg-white"
          />
        </div>
      </Cell>

      <Cell name="flipwords" className="h-64 text-white sm:h-auto sm:min-h-72 lg:col-span-7" style={{ background: VIOLET_FILL }}>
        <p className="flex size-full flex-col justify-end px-5 pb-6 text-[clamp(2.25rem,5.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em] sm:px-8 sm:pb-8">
          <span>Today you ship the</span>
          <FlipWords words={words} className="-ml-1" duration={2400} />
        </p>
      </Cell>

      <Cell name="ticker" className="lg:col-span-7">
        <div className="flex size-full flex-col justify-end gap-6 px-5 pb-6 pt-20 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-8">
          <NumberTicker
            value={componentCount}
            className="-ml-[0.04em] text-[8.5rem] font-semibold leading-[0.74] tracking-[-0.07em] sm:text-[11rem] lg:text-[9rem] xl:text-[11rem]"
          />
          <div className="sm:pb-px">
            <div
              aria-hidden="true"
              className="grid w-fit gap-[5px] lg:gap-1 xl:gap-[5px]"
              style={{ gridTemplateColumns: `repeat(${Math.ceil(componentCount / 5)}, auto)` }}
            >
              {Array.from({ length: componentCount }, (_, i) => (
                <span key={i} className="size-[9px] lg:size-[7px] xl:size-[9px] rounded-full bg-foreground" />
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">One dot for every free component.</p>
          </div>
        </div>
      </Cell>

      <Cell name="spotlightcard" className="h-64 sm:h-72 lg:col-span-5">
        <SpotlightCard color={VIOLET} reveal size={380} radius={0} className="size-full border-0 bg-background shadow-none">
          {/* A faint copy of the dots the light reveals, on the same 16px grid. */}
          <div className="flex h-64 flex-col justify-end bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_16%,transparent)_1px,transparent_1px)] bg-[length:16px_16px] px-5 pb-6 sm:h-72 sm:px-8 sm:pb-8">
            <p className="text-3xl font-semibold leading-none tracking-[-0.04em] sm:text-4xl">
              Light that
              <br />
              follows you
            </p>
          </div>
        </SpotlightCard>
      </Cell>

      <Cell name="dock" className="h-64 sm:h-72 lg:col-span-7">
        <div className="flex size-full items-end justify-center pb-8 sm:pb-12">
          <DocsDock size={48} count={3} className="sm:hidden" />
          <DocsDock size={52} count={6} className="hidden sm:inline-flex" />
        </div>
      </Cell>
    </ul>
  </div>
);
