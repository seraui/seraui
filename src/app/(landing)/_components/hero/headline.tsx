import type { ReactNode } from 'react';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { CardStack } from './card-stack';
import { BRAND } from './constants';
import { In } from './entrance';
import { SpringCard } from './spring-card';

/** When the first word appears, and the gap to each next one, in ms. */
const HEADLINE_START = 90;
const WORD_STEP = 55;

export const Headline = ({ id }: { id: string }) => {
  const lines: ReactNode[][] = [
    ['Make', 'your', <CardStack key="cards" />, 'shadcn'],
    [
      'site',
      <SpringCard key="move">
        <AuroraText colors={BRAND} glow>
          move.
        </AuroraText>
      </SpringCard>,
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
