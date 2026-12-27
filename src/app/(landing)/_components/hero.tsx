'use client';

import { ArrowRight, Check, Copy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { cn } from '@/lib/utils';
import { Collage } from './collage';
import { DotField } from './dot-field';

const EASE_OUT = 'cubic-bezier(0.23,1,0.32,1)';
/** Brand: the logo's violet and the default button's blues. */
const BRAND = ['#8c52ff', '#b794ff', '#6a9eff', '#2a7cff'];
const INSTALL_COMMAND =
  'npx shadcn@latest add https://seraui.com/registry/hero.json';

/* ------------------------------------------------------------------ */
/* Entrance: one CSS stagger, no JS, skipped under reduced motion.     */
/* ------------------------------------------------------------------ */

const EntranceStyles = () => (
  <style>{`
    @keyframes hero-rise {
      from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
    }
    .hero-in { animation: hero-rise 640ms ${EASE_OUT} both; }

    /* Badge: a light that travels round the pill's border, with a halo. */
    @property --hero-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
    @keyframes hero-spin { to { --hero-angle: 360deg; } }
    .hero-beam, .hero-halo {
      position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
      background: conic-gradient(from var(--hero-angle), transparent 0 62%, ${BRAND[0]} 78%, ${BRAND[1]} 86%, ${BRAND[2]} 93%, transparent 100%);
      animation: hero-spin 3.6s linear infinite;
    }
    .hero-beam {
      padding: 1px;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    }
    .hero-halo { z-index: -1; filter: blur(12px); opacity: 0.55; }

    /* "New" chip: hard-edged wave bands that flow upward forever. The SVG holds
       the band cycle twice (+ a buffer); one cycle is 40 of its 90 units, so
       -40/90 of its height loops seamlessly. Constant speed, on the GPU. */
    @keyframes hero-wave { to { transform: translate3d(0, calc(-400% / 9), 0); } }
    .hero-wave { animation: hero-wave 6s linear infinite; will-change: transform; }

    /* Primary CTA: one diagonal sheen per hover. */
    .hero-shine::after {
      content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background: linear-gradient(110deg, transparent 30%, color-mix(in oklch, var(--background) 32%, transparent) 50%, transparent 70%);
      translate: -110% 0;
    }
    @media (hover: hover) {
      .hero-shine:hover::after { translate: 110% 0; transition: translate 750ms ${EASE_OUT}; }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-in, .hero-beam, .hero-halo, .hero-wave { animation: none; }
      .hero-shine::after { display: none; }
    }
  `}</style>
);

/** Fades its child in at `delay` ms as part of the hero entrance. */
const In = ({
  delay,
  className,
  children,
  as: Tag = 'div',
}: {
  delay: number;
  className?: string;
  children: ReactNode;
  as?: 'div' | 'span' | 'p';
}) => (
  <Tag className={cn('hero-in', className)} style={{ animationDelay: `${delay}ms` }}>
    {children}
  </Tag>
);

/* ------------------------------------------------------------------ */
/* Headline: the approved copy, revealed word by word.                 */
/* ------------------------------------------------------------------ */

const Rose = () => (
  <Image
    src="/images/rose.webp"
    alt=""
    width={70}
    height={70}
    priority
    unoptimized
    className="mx-[0.04em] inline size-[0.9em] align-[-0.1em]"
  />
);

/** When the first word appears, and the gap to each next one, in ms. */
const HEADLINE_START = 90;
const WORD_STEP = 55;

const Headline = () => {
  const lines: ReactNode[][] = [
    ['Make', 'your', <Rose key="rose" />, 'shadcn'],
    [
      'site',
      <AuroraText key="move" colors={BRAND} glow>
        move.
      </AuroraText>,
    ],
  ];
  let i = 0;
  return (
    <h1
      id="hero-title"
      className="mt-8 text-[clamp(2.5rem,7.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
    >
      <span className="sr-only">Make your shadcn site move.</span>
      {lines.map((words, l) => (
        <span key={l} aria-hidden="true" className="block">
          {words.map((word, w) => (
            <span key={w}>
              <In as="span" delay={HEADLINE_START + WORD_STEP * i++} className="inline-block">
                {word}
              </In>
              {w < words.length - 1 ? ' ' : null}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

/* ------------------------------------------------------------------ */
/* Badge                                                               */
/* ------------------------------------------------------------------ */

// Shades of the brand violet (#8c52ff), one per band, light to deep.
const VIOLET = ['#c4a6ff', '#a87cff', '#8c52ff', '#7438ec'];

// Two full cycles of four 10-unit bands plus one buffer band: 90 units tall.
const BAND = 10;
const bands = Array.from({ length: 9 }, (_, i) => ({
  y: i * BAND,
  color: VIOLET[i % VIOLET.length],
}));

/** A band's crisp wavy top edge (two waves across), filled down to the bottom. */
const wavePath = (y: number) =>
  `M0 ${y} Q12.5 ${y - 3} 25 ${y} T50 ${y} T75 ${y} T100 ${y} V90 H0Z`;

const WaveChip = ({ children }: { children: ReactNode }) => (
  <span
    className="relative overflow-hidden rounded-full px-2 py-0.5 text-xs font-semibold text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)]"
    style={{ backgroundColor: VIOLET[3] }}
  >
    {/* 225% tall (90 of the chip's 40 units); the overflow is clipped. */}
    <svg
      aria-hidden="true"
      viewBox="0 0 100 90"
      preserveAspectRatio="none"
      className="hero-wave absolute inset-x-0 top-0 h-[225%] w-full"
    >
      {bands.map((b) => (
        <path key={b.y} d={wavePath(b.y)} fill={b.color} />
      ))}
    </svg>
    <span className="relative [text-shadow:0_1px_1px_rgb(0_0_0/0.35)]">{children}</span>
  </span>
);

const NewBadge = () => (
  <Link
    href="/docs/ai"
    className="group relative isolate inline-flex h-8 items-center gap-2 rounded-full border border-foreground/10 bg-background/80 pl-1 pr-3 text-sm text-muted-foreground backdrop-blur-md outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground"
  >
    <span aria-hidden="true" className="hero-halo" />
    <span aria-hidden="true" className="hero-beam" />
    <WaveChip>New</WaveChip>
    Set up your AI assistant
    <ArrowRight
      aria-hidden="true"
      className="size-3.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-0.5"
    />
  </Link>
);

/* ------------------------------------------------------------------ */
/* CTAs                                                                */
/* ------------------------------------------------------------------ */

const pill =
  'relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium outline-none transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:active:scale-100';

const BrowseButton = () => (
  <Link
    href="/docs"
    className={cn(
      pill,
      'hero-shine group bg-foreground pr-5 text-background shadow-[0_1px_2px_rgb(0_0_0/0.1),inset_0_1px_0_rgb(255_255_255/0.12)] [@media(hover:hover)]:hover:shadow-[0_10px_32px_-10px_#8c52ff,inset_0_1px_0_rgb(255_255_255/0.12)]'
    )}
  >
    Browse components
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-0.5"
    />
  </Link>
);

const labelClass =
  'col-start-1 row-start-1 text-center transition-[opacity,translate,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:blur-none';

const iconClass =
  'col-start-1 row-start-1 size-4 transition-[opacity,scale,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:blur-none';

const CopyInstallButton = ({ className }: { className?: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy install command: ${INSTALL_COMMAND}`}
      className={cn(
        pill,
        'border border-foreground/10 bg-foreground/[0.06] text-foreground backdrop-blur-md [@media(hover:hover)]:hover:bg-foreground/10',
        className
      )}
    >
      <span aria-hidden="true" className="grid">
        <Copy className={cn(iconClass, copied && 'scale-90 opacity-0 blur-[2px]')} />
        <Check
          className={cn(
            iconClass,
            'text-emerald-600 dark:text-emerald-400',
            !copied && 'scale-90 opacity-0 blur-[2px]'
          )}
        />
      </span>
      {/* Both labels share one cell, so the button keeps its width. */}
      <span aria-hidden="true" className="grid">
        <span className={cn(labelClass, copied && '-translate-y-1.5 opacity-0 blur-[3px]')}>
          Copy install command
        </span>
        <span className={cn(labelClass, !copied && 'translate-y-1.5 opacity-0 blur-[3px]')}>
          Copied to clipboard
        </span>
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};

/* ------------------------------------------------------------------ */
/* Framework logos                                                     */
/* ------------------------------------------------------------------ */

const frameworks: { name: string; light: string; dark?: string; invertDark?: boolean }[] = [
  { name: 'Next.js', light: 'nextjs.svg', invertDark: true },
  { name: 'React', light: 'react-light.svg', dark: 'react-dark.svg' },
  { name: 'Vite', light: 'vite.svg' },
  { name: 'Astro', light: 'astro-light.svg', dark: 'astro-dark.svg' },
  { name: 'TanStack Start', light: 'tanstack-light.svg', dark: 'tanstack-dark.svg' },
  { name: 'React Router', light: 'react-router-light.svg', dark: 'react-router-dark.svg' },
];

const LOGO_SIZE = 28;

const FrameworkRow = () => (
  <div className="flex flex-col items-center gap-5">
    <p className="text-sm text-muted-foreground">Works with your stack</p>
    <ul role="list" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-9">
      {frameworks.map((f) => (
        <li
          key={f.name}
          className="grayscale transition-[filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:grayscale-0"
        >
          <img
            src={`/logos/frameworks/${f.light}`}
            alt={f.name}
            title={f.name}
            width={LOGO_SIZE}
            height={LOGO_SIZE}
            style={{ height: LOGO_SIZE, width: 'auto' }}
            className={cn(f.dark && 'dark:hidden', f.invertDark && 'dark:invert')}
          />
          {f.dark ? (
            <img
              src={`/logos/frameworks/${f.dark}`}
              alt={f.name}
              title={f.name}
              width={LOGO_SIZE}
              height={LOGO_SIZE}
              style={{ height: LOGO_SIZE, width: 'auto' }}
              className="hidden dark:block"
            />
          ) : null}
        </li>
      ))}
    </ul>
  </div>
);

/* ------------------------------------------------------------------ */
/* Hero: a rounded panel over a dot field, then the component collage. */
/* ------------------------------------------------------------------ */

export const Hero = ({ componentCount }: { componentCount: number }) => (
  <>
    <EntranceStyles />
    <div className="p-2 sm:p-3">
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-b from-zinc-200/70 via-zinc-100/60 to-background ring-1 ring-black/[0.06] dark:from-zinc-800/80 dark:via-zinc-900/70 dark:to-background dark:ring-white/[0.08]"
      >
        <DotField className="-z-10 text-zinc-900/45 dark:text-zinc-100/40" />

        {/* Room for the site header, which floats over the top of the panel. */}
        <div aria-hidden="true" className="h-20 sm:h-24" />

        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
          <In delay={0}>
            <NewBadge />
          </In>

          <Headline />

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
