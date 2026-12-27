'use client';

/**
 * PROTOTYPE, throwaway. Pieces of the variant A hero.
 * Question: what should the landing hero look like? See ./index.tsx.
 */

import { ArrowRight, Check, Copy, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { Logo } from '@/assets/icons/logo';
import { GitHubIcon } from '@/assets/icons/github';
import { SearchModal } from '@/components/site/search-modal';
import { ThemeSwitcher } from '@/components/site/theme';
import { topNavigation } from '@/constants/navigation';
import { useGitHubStats } from '@/hooks/use-github-stats';
import { cn } from '@/lib/utils';

export const EASE_OUT = 'cubic-bezier(0.23,1,0.32,1)';
/** Brand: the logo's violet and the default button's blues. */
export const BRAND = ['#8c52ff', '#b794ff', '#6a9eff', '#2a7cff'];
export const INSTALL_COMMAND =
  'npx shadcn@latest add https://seraui.com/registry/hero.json';

/* ------------------------------------------------------------------ */
/* Entrance: one CSS stagger, no JS, skipped under reduced motion.     */
/* ------------------------------------------------------------------ */

export const EntranceStyles = () => (
  <style>{`
    @keyframes hp-rise {
      from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
    }
    .hp-in { animation: hp-rise 640ms ${EASE_OUT} both; }

    /* Badge: a light that travels round the pill's border, with a halo. */
    @property --hp-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
    @keyframes hp-spin { to { --hp-angle: 360deg; } }
    .hp-beam, .hp-halo {
      position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
      background: conic-gradient(from var(--hp-angle), transparent 0 62%, ${BRAND[0]} 78%, ${BRAND[1]} 86%, ${BRAND[2]} 93%, transparent 100%);
      animation: hp-spin 3.6s linear infinite;
    }
    .hp-beam {
      padding: 1px;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    }
    .hp-halo { z-index: -1; filter: blur(12px); opacity: 0.55; }

    /* "New" chip: hard-edged wave bands that flow upward forever. The SVG holds
       the band cycle twice (+ a buffer); one cycle is 40 of its 90 units, so
       -40/90 of its height loops seamlessly. Constant speed, on the GPU. */
    @keyframes hp-wave { to { transform: translate3d(0, calc(-400% / 9), 0); } }
    .hp-wave { animation: hp-wave 6s linear infinite; will-change: transform; }

    /* Primary CTA: one diagonal sheen per hover. */
    .hp-shine::after {
      content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background: linear-gradient(110deg, transparent 30%, color-mix(in oklch, var(--background) 32%, transparent) 50%, transparent 70%);
      translate: -110% 0;
    }
    @media (hover: hover) {
      .hp-shine:hover::after { translate: 110% 0; transition: translate 750ms ${EASE_OUT}; }
    }

    @media (prefers-reduced-motion: reduce) {
      .hp-in, .hp-beam, .hp-halo, .hp-wave { animation: none; }
      .hp-shine::after { display: none; }
    }
  `}</style>
);

/** Fades its child in at `delay` ms as part of the hero entrance. */
export const In = ({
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
  <Tag className={cn('hp-in', className)} style={{ animationDelay: `${delay}ms` }}>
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

const WORD_STEP = 55;

export const Headline = ({
  className,
  start = 120,
}: {
  className?: string;
  start?: number;
}) => {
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
    <h1 id="hero-title" className={className}>
      <span className="sr-only">Make your shadcn site move.</span>
      {lines.map((words, l) => (
        <span key={l} aria-hidden="true" className="block">
          {words.map((word, w) => (
            <span key={w}>
              <In as="span" delay={start + WORD_STEP * i++} className="inline-block">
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
      className="hp-wave absolute inset-x-0 top-0 h-[225%] w-full"
    >
      {bands.map((b) => (
        <path key={b.y} d={wavePath(b.y)} fill={b.color} />
      ))}
    </svg>
    <span className="relative [text-shadow:0_1px_1px_rgb(0_0_0/0.35)]">{children}</span>
  </span>
);

export const NewBadge = ({ className }: { className?: string }) => (
  <Link
    href="/docs/ai"
    className={cn(
      'group relative isolate inline-flex h-8 items-center gap-2 rounded-full border border-foreground/10 bg-background/80 pl-1 pr-3 text-sm text-muted-foreground backdrop-blur-md outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground',
      className
    )}
  >
    <span aria-hidden="true" className="hp-halo" />
    <span aria-hidden="true" className="hp-beam" />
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

export const BrowseButton = ({ className }: { className?: string }) => (
  <Link
    href="/docs"
    className={cn(
      pill,
      'hp-shine group bg-foreground pr-5 text-background shadow-[0_1px_2px_rgb(0_0_0/0.1),inset_0_1px_0_rgb(255_255_255/0.12)] [@media(hover:hover)]:hover:shadow-[0_10px_32px_-10px_#8c52ff,inset_0_1px_0_rgb(255_255_255/0.12)]',
      className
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

export const CopyInstallButton = ({ className }: { className?: string }) => {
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

export const FrameworkRow = () => (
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
/* Halftone dot field: canvas, dot radius = shape(x, y). The pointer   */
/* swells nearby dots. Idle = no frames drawn.                         */
/* ------------------------------------------------------------------ */

export type DotShape = (x: number, y: number, w: number, h: number) => number;

const SPACING = 11;
const GLOW_RADIUS = 200;
const GLOW_STRENGTH = 0.85;

export const DotField = ({
  shape,
  maxRadius = 2.6,
  className,
}: {
  shape: DotShape;
  maxRadius?: number;
  className?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef(shape);
  shapeRef.current = shape;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hover = window.matchMedia('(hover: hover)').matches;
    const interactive = hover && !reduce;

    let w = 0;
    let h = 0;
    let raf = 0;
    let boost = 0;
    let target = 0;
    const p = { x: -1e4, y: -1e4 };
    const goal = { x: -1e4, y: -1e4 };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.beginPath();
      const half = SPACING / 2;
      for (let y = half; y < h; y += SPACING) {
        for (let x = half; x < w; x += SPACING) {
          let t = Math.max(0, Math.min(1, shapeRef.current(x, y, w, h)));
          if (boost > 0.001) {
            const d = Math.hypot(x - p.x, y - p.y);
            if (d < GLOW_RADIUS) {
              const k = 1 - d / GLOW_RADIUS;
              t += (1 - t) * k * k * boost * GLOW_STRENGTH;
            }
          }
          const r = maxRadius * t;
          if (r < 0.3) continue;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const tick = () => {
      boost += (target - boost) * 0.12;
      p.x += (goal.x - p.x) * 0.2;
      p.y += (goal.y - p.y) * 0.2;
      draw();
      const settled =
        Math.abs(target - boost) < 0.005 &&
        Math.abs(goal.x - p.x) < 0.5 &&
        Math.abs(goal.y - p.y) < 0.5;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (inside && target === 0) {
        // Enter: start the glow where the pointer is, not where it left.
        p.x = x;
        p.y = y;
      }
      goal.x = x;
      goal.y = y;
      target = inside ? 1 : 0;
      kick();
    };

    resize();
    setReady(true);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (interactive) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [maxRadius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 size-full transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
        ready ? 'opacity-100' : 'opacity-0',
        className
      )}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Nav: a landing-only header. Prototype: no mobile drawer.            */
/* ------------------------------------------------------------------ */

const navLink =
  'rounded-full px-3 py-1.5 text-sm text-muted-foreground outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground';

const Stars = () => {
  const { stars } = useGitHubStats();
  return (
    <Link
      href="https://github.com/seraui/seraui"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Sera UI on GitHub, ${stars} stars`}
      className="flex h-9 items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 text-sm font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-foreground/[0.08]"
    >
      <GitHubIcon className="size-4 fill-current" />
      <span className="min-w-[3.5ch] tabular-nums">
        {stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars}
      </span>
    </Link>
  );
};

const LandingNav = ({
  className,
  style,
  compact = false,
}: {
  className?: string;
  style?: CSSProperties;
  /** Collapse the search field to an icon: used by the floating island. */
  compact?: boolean;
}) => {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header style={style} className={cn('relative z-10 flex items-center justify-between gap-4', className)}>
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo className="size-6 fill-rose-500" />
            <span className="text-[17px] font-semibold tracking-tight">Sera UI</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center md:flex">
            {topNavigation.map((item) => (
              <Link key={item.label} href={item.href} className={navLink}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          {/* The field narrows to an icon when compact; label and shortcut fade. */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className={cn(
              'flex h-9 w-9 cursor-pointer items-center overflow-hidden rounded-full border border-foreground/10 bg-foreground/[0.04] text-sm text-muted-foreground outline-none transition-[width,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none [@media(hover:hover)]:hover:bg-foreground/[0.08]',
              !compact && 'lg:w-56'
            )}
          >
            {/* 34px = the 36px button minus its border: the icon sits dead centre. */}
            <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center">
              <Search className="size-4" />
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'flex flex-1 items-center justify-between whitespace-nowrap pr-1.5 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
                compact ? 'opacity-0' : 'opacity-0 lg:opacity-100'
              )}
            >
              Search
              <kbd className="rounded-full bg-foreground/[0.08] px-2 py-0.5 font-sans text-xs">⌘K</kbd>
            </span>
          </button>
          <Stars />
          <ThemeSwitcher />
        </div>
      </header>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Floating nav: a wide pill at the top that squeezes to an island     */
/* once the page scrolls.                                              */
/* ------------------------------------------------------------------ */

export const FloatingNav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6">
      <LandingNav
        compact={scrolled}
        style={{ width: scrolled ? 'min(100%, 46rem)' : 'min(100%, max(80%, 46rem))' }}
        className={cn(
          'pointer-events-auto h-14 rounded-full border pl-5 pr-2 backdrop-blur-xl transition-[width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
          scrolled
            ? 'border-foreground/10 bg-background/75 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.35)]'
            : 'border-foreground/[0.07] bg-background/30 shadow-none'
        )}
      />
    </div>
  );
};
