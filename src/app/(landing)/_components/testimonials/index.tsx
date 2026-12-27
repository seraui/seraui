'use client';

import { Pause, Play, SkipForward } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import { BLUSH, BRAND, INK, PALE_LILAC, PAPER } from '../hero/constants';
import { Section } from '../shared/section';
import { longTestimonials, shortTestimonials, type TestimonialItem } from './data';
import { HalftonePhoto } from './halftone-photo';

/** A touch darker than the logo's violet, so small white text on it passes AA contrast. */
const VIOLET_FILL = `color-mix(in srgb, ${BRAND[0]} 96%, black)`;

/** Close to their backgrounds, so the faces stay quieter than the quotes. */
const LILAC_DOTS = '#a98de6';
const BLUSH_DOTS = '#d99896';

/** One small poster changes this often, and they take turns, so each stays twice as long. */
const SHORT_SECONDS = 4;
/** Enough time to read the quote at a calm pace. */
const longSeconds = ({ text }: TestimonialItem) => 4 + text.length / 25;

/** Laptops with short screens get shorter posters, so the bigger sizes need height too. */
const shortSize = ({ text }: TestimonialItem) =>
  text.length < 60
    ? 'text-xl leading-[1.08] xl:text-2xl xl:leading-[1.08] xl:[@media(min-height:800px)]:text-3xl xl:[@media(min-height:800px)]:leading-[1.05]'
    : text.length < 100
      ? 'text-base leading-tight xl:[@media(min-height:800px)]:text-xl xl:[@media(min-height:800px)]:leading-tight'
      : 'text-[13px] leading-snug tracking-[-0.01em] lg:text-sm lg:leading-snug xl:[@media(min-height:800px)]:text-base xl:[@media(min-height:800px)]:leading-snug';

const longSize = ({ text }: TestimonialItem) =>
  text.length < 300
    ? 'text-xl leading-[1.18] sm:text-2xl sm:leading-[1.15] xl:text-3xl xl:leading-[1.13]'
    : 'text-[15px] leading-snug tracking-[-0.01em] sm:text-lg sm:leading-snug xl:text-xl xl:leading-snug';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const subscribeToMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

type PosterProps = {
  items: TestimonialItem[];
  index: number;
  size: (item: TestimonialItem) => string;
  avatar?: boolean;
  className?: string;
  style: React.CSSProperties;
  children?: React.ReactNode;
};

/** Every quote shares one grid cell, so the poster is as tall as its longest and never jumps. */
const QuotePoster = ({ items, index, size, avatar, className, style, children }: PosterProps) => (
  <div className={cn('relative grid min-w-0', className)} style={style}>
    {items.map((item, i) => (
      <figure
        key={item.photo}
        className={cn(
          'col-start-1 row-start-1 flex min-w-0 flex-col justify-between gap-4 transition-[opacity,translate,filter,visibility] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:blur-none',
          // The old quote leaves first, so the two are never readable at once.
          i === index
            ? 'delay-150 duration-300'
            : 'invisible -translate-y-1.5 opacity-0 blur-[2px] duration-150'
        )}
      >
        <blockquote
          className={cn('whitespace-pre-line text-pretty font-semibold tracking-[-0.025em]', size(item))}
        >
          {item.text}
        </blockquote>
        <figcaption className="flex items-center gap-3 text-xs sm:text-sm">
          {avatar && (
            <img
              src={`/images/testimonials/${item.photo}.webp`}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="size-10 rounded-full object-cover"
            />
          )}
          <span className="min-w-0">
            <span className="block font-semibold">{item.name}</span>
            <span className="block opacity-80">{item.title}</span>
          </span>
        </figcaption>
      </figure>
    ))}
    {children}
  </div>
);

type FacePosterProps = {
  item: TestimonialItem;
  className?: string;
  background: string;
  dots: string;
};

const FacePoster = ({ item, className, background, dots }: FacePosterProps) => (
  <div className={cn('relative overflow-hidden', className)} style={{ background }}>
    {/* Slightly too big, so the uneven ends of the dot rows stay outside. */}
    <HalftonePhoto
      item={item}
      className="absolute inset-0 size-full scale-[1.03] object-cover"
      style={{ color: dots }}
    />
  </div>
);

const controlClass =
  'grid size-11 cursor-pointer place-items-center rounded-full bg-white/15 outline-none transition-[background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-white motion-safe:active:scale-[0.97] [@media(hover:hover)]:hover:bg-white/25';

/**
 * One printed sheet that fits on one screen. Its posters change one at a time until
 * everyone has been shown. It waits while the pointer is on it or it is out of view.
 */
export const Testimonials = () => {
  const sheet = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const waited = useRef({ short: 0, long: 0 });
  const [shortStep, setShortStep] = useState(0);
  const [longStep, setLongStep] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const playing = choice ?? !reducedMotion;

  // The small posters take turns and stay 2 or 3 people apart, so they never show the same one.
  const first = Math.ceil(shortStep / 2) % shortTestimonials.length;
  const second = (3 + Math.floor(shortStep / 2)) % shortTestimonials.length;
  const long = longStep % longTestimonials.length;

  useEffect(() => {
    if (!playing || !sheet.current) return;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 }
    );
    observer.observe(sheet.current);
    const timer = setInterval(() => {
      if (!visible || hovered.current || document.hidden) return;
      const wait = waited.current;
      wait.short++;
      wait.long++;
      // Only one poster changes per second, so two never compete for attention.
      if (wait.short >= SHORT_SECONDS) {
        wait.short = 0;
        setShortStep((step) => step + 1);
      } else if (wait.long >= longSeconds(longTestimonials[long])) {
        wait.long = 0;
        setLongStep((step) => step + 1);
      }
    }, 1000);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [playing, long]);

  const next = () => {
    waited.current = { short: 0, long: 0 };
    setShortStep((step) => step + 2);
    setLongStep((step) => step + 1);
  };

  return (
    <Section id="testimonials" title="What developers say">
      <div
        ref={sheet}
        onPointerEnter={(e) => {
          hovered.current = e.pointerType === 'mouse';
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        className="grid grid-cols-2 overflow-hidden rounded-[28px] lg:auto-rows-[clamp(15rem,calc(50svh-8rem),17rem)] lg:grid-cols-4"
      >
        <FacePoster item={shortTestimonials[first]} background={PALE_LILAC} dots={LILAC_DOTS} />
        <QuotePoster
          items={shortTestimonials}
          index={first}
          size={shortSize}
          className="min-h-56 p-4 sm:p-6 lg:min-h-0"
          style={{ background: INK, color: PAPER }}
        />
        <QuotePoster
          items={longTestimonials}
          index={long}
          size={longSize}
          avatar
          className="col-span-2 p-6 lg:row-span-2 xl:p-8"
          style={{ background: VIOLET_FILL, color: 'white' }}
        >
          <div className="absolute bottom-5 right-5 flex gap-2 xl:bottom-7 xl:right-7">
            <button
              type="button"
              aria-label={playing ? 'Pause testimonials' : 'Play testimonials'}
              onClick={() => setChoice(!playing)}
              className={controlClass}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button type="button" aria-label="Next testimonials" onClick={next} className={controlClass}>
              <SkipForward className="size-4" />
            </button>
          </div>
        </QuotePoster>
        {/* Phones have room for one pair, and it goes through the same people. */}
        <QuotePoster
          items={shortTestimonials}
          index={second}
          size={shortSize}
          className="hidden p-6 lg:grid"
          style={{ background: PAPER, color: INK }}
        />
        <FacePoster
          item={shortTestimonials[second]}
          className="hidden lg:block"
          background={BLUSH}
          dots={BLUSH_DOTS}
        />
      </div>
    </Section>
  );
};
