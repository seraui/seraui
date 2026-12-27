import { BLUSH, BRAND, INK, PALE_LILAC, PAPER, ROSE } from '../hero/constants';

const [VIOLET, LILAC, , BLUE] = BRAND;

const poster = (title: string, background: string, shapes: string) => ({
  title,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 232"><rect width="176" height="232" fill="${background}"/>${shapes}</svg>`
  )}`,
});

const halftone = Array.from({ length: 11 * 8 }, (_, i) => {
  const row = Math.floor(i / 8);
  return `<circle cx="${11 + (i % 8) * 22}" cy="${6 + row * 22}" r="${1 + row}"/>`;
}).join('');

export const posters = [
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

export const floor = [
  { position: '38%', color: LILAC, thickness: 1, glow: 1, animation: 'sweep' },
  { position: '45%', color: VIOLET, thickness: 1, glow: 0.35 },
  { position: '55%', color: VIOLET, thickness: 1, glow: 0.5 },
  { position: '67%', color: VIOLET, thickness: 2, glow: 0.6 },
  { position: '82%', color: BLUE, thickness: 3, glow: 0.8, animation: 'pulse' },
] as const;
