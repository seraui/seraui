import Image from 'next/image';
import type { ReactNode } from 'react';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { BRAND } from './constants';
import { In } from './entrance';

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

export const Headline = ({ id }: { id: string }) => {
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
      id={id}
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
