import type { ComponentType } from 'react';
import { BLUSH, BRAND, INK, PALE_LILAC, PAPER, ROSE } from '../hero/constants';
import { type PosterArtKey, ROSE_FILL } from './data';

const VIOLET = BRAND[0];

const artProps = {
  viewBox: '0 0 360 240',
  'aria-hidden': true,
  className: 'size-full',
} as const;

const PricingArt = () => (
  <svg {...artProps} preserveAspectRatio="xMidYMax meet">
    <path d="M24 240V96h96v144Z" fill={PALE_LILAC} />
    <path d="M132 240V40h96v200Z" fill={VIOLET} />
    <path d="M240 240V96h96v144Z" fill={PAPER} />
    <circle cx="72" cy="138" r="20" fill={INK} />
    <circle cx="180" cy="88" r="26" fill={PAPER} />
    <circle cx="288" cy="138" r="20" fill={ROSE} />
    <g strokeWidth="8" strokeLinecap="round">
      <path d="M48 184h48M48 206h30" stroke={INK} />
      <path d="M156 144h48M156 166h48M156 188h30" stroke={PAPER} />
      <path d="M264 184h48M264 206h30" stroke={INK} />
    </g>
  </svg>
);

const MarkdownArt = () => (
  <svg {...artProps} preserveAspectRatio="xMidYMid meet">
    <clipPath id="ai-markdown-mark">
      <path d="M130 8h40l-10 58h50l10-58h40l-10 58h46v38h-53l-7 40h48v38h-55l-9 52h-40l9-52h-50l-9 52H90l9-52H52v-38h54l7-40H64V66h56Z" />
    </clipPath>
    <g
      clipPath="url(#ai-markdown-mark)"
      stroke={VIOLET}
      strokeLinecap="round"
      strokeDasharray="0 11"
    >
      {Array.from({ length: 25 }, (_, row) => (
        <path
          key={row}
          d={`M${row % 2 ? 5.5 : 0} ${row * 9.6 + 4}H360`}
          strokeWidth={15 - row * 0.44}
        />
      ))}
    </g>
  </svg>
);

const RoundArt = () => (
  <svg {...artProps} preserveAspectRatio="xMidYMid meet">
    <path d="M40 24h150v150H40Z" fill={BLUSH} />
    <circle cx="228" cy="142" r="84" fill={INK} />
    <path d="M190 67.1V174H150.3A84 84 0 0 1 190 67.1Z" fill={PAPER} />
    <path
      d="m262 158 58 22c8 3 8 13 0 16l-24 9-9 24c-3 8-13 8-16 0l-22-58c-3-8 5-16 13-13Z"
      fill={PAPER}
      stroke={ROSE_FILL}
      strokeWidth="7"
    />
  </svg>
);

export const posterArt: Record<PosterArtKey, ComponentType> = {
  pricing: PricingArt,
  markdown: MarkdownArt,
  round: RoundArt,
};
