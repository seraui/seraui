/**
 * Small two-tone drawings of what each component looks like, on a 24px grid.
 * Network nodes take an image, so they are data URIs. `s` is solid ink, `f` the faint tone, `p` the paper behind.
 */
const draw = (ink: string, body: (s: string, f: string, p: string) => string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 44 44" fill="none" stroke-linecap="round" stroke-linejoin="round">${body(
      `fill="${ink}"`,
      `fill="${ink}" fill-opacity=".3"`,
      `fill="${ink}" fill-opacity=".14"`
    ).replaceAll('INK', ink)}</svg>`
  )}`;

const WHITE = '#fff';
const BLACK = '#18181b';

export const icons = {
  // A window with a sidebar and content blocks.
  app: draw(WHITE, (s, f) => `<rect x="1" y="3" width="22" height="18" rx="4" ${f}/><path d="M5 3h14a4 4 0 0 1 4 4v1H1V7a4 4 0 0 1 4-4Z" ${s}/><rect x="4" y="11" width="5" height="7" rx="1.5" ${s}/><rect x="11.5" y="11" width="8.5" height="3" rx="1.5" ${s}/><rect x="11.5" y="15.5" width="5.5" height="2.5" rx="1.25" ${s}/>`),
  // A pill being clicked.
  button: draw(WHITE, (s, f) => `<rect x="0" y="4" width="24" height="12" rx="6" ${f}/><circle cx="5.5" cy="10" r="1.5" ${s}/><path d="m12.5 9.5 9.2 3.7c.7.3.7 1.3 0 1.5l-3.7 1.3-1.4 3.7c-.3.7-1.2.7-1.5 0l-3.5-9.3c-.2-.6.3-1.1.9-.9Z" ${s}/>`),
  // Three events on a line, the first one done.
  timeline: draw(WHITE, (s, f) => `<path d="M5 5v14" stroke="INK" stroke-opacity=".4" stroke-width="2"/><circle cx="5" cy="4" r="3" ${s}/><circle cx="5" cy="12" r="3" ${s}/><circle cx="5" cy="20" r="3" ${s}/><rect x="11" y="2.5" width="12" height="3" rx="1.5" ${s}/><rect x="11" y="10.5" width="8" height="3" rx="1.5" ${f}/><rect x="11" y="18.5" width="10" height="3" rx="1.5" ${f}/>`),
  // A tray with the middle item magnified.
  dock: draw(WHITE, (s, f) => `<rect x="0" y="11" width="24" height="10" rx="4" ${f}/><rect x="2.5" y="13.5" width="5" height="5" rx="1.5" ${s}/><rect x="8" y="5" width="8" height="8" rx="2.4" ${s}/><rect x="16.5" y="13.5" width="5" height="5" rx="1.5" ${s}/>`),
  // A price card in front of another plan.
  pricing: draw(WHITE, (s, f) => `<rect x="9" y="1" width="14" height="18" rx="3.5" ${f}/><rect x="1" y="4" width="15" height="19" rx="3.5" ${s}/><g stroke="#000" stroke-opacity=".55" stroke-width="1.9"><path d="M11.3 10.8c-.4-1-1.4-1.6-2.8-1.6-1.6 0-2.8.8-2.8 2.1 0 3 5.7 1.4 5.7 4.4 0 1.3-1.2 2.1-2.9 2.1-1.5 0-2.6-.6-3-1.7M8.5 7.5v12"/></g>`),
  // A search field with results under it.
  search: draw(BLACK, (s, f, p) => `<rect x="0" y="3" width="24" height="18" rx="4.5" ${p}/><circle cx="6.8" cy="8.3" r="2.5" stroke="INK" stroke-width="1.9"/><path d="m8.8 10.3 1.7 1.7" stroke="INK" stroke-width="1.9"/><rect x="13" y="7.3" width="7.5" height="2.4" rx="1.2" ${s}/><rect x="4" y="15" width="16" height="2.4" rx="1.2" ${f}/>`),
  // A form: avatar, field, button.
  login: draw(BLACK, (s, f, p) => `<rect x="3" y="0" width="18" height="24" rx="4.5" ${p}/><circle cx="12" cy="6" r="2.8" ${s}/><rect x="6.5" y="11.5" width="11" height="2.8" rx="1.4" ${f}/><rect x="6.5" y="16.5" width="11" height="4" rx="2" ${s}/>`),
  // A letter with a sparkle.
  text: draw(BLACK, (s, f) => `<path d="M2.5 9V6h13v3M9 6v14M6.5 20h5" stroke="INK" stroke-width="2.8"/><path d="M19.5 9.5c.5 2.4 1.3 3.2 3.7 3.7-2.4.5-3.2 1.3-3.7 3.7-.5-2.4-1.3-3.2-3.7-3.7 2.4-.5 3.2-1.3 3.7-3.7Z" ${s}/><circle cx="20.5" cy="4" r="1.6" ${f}/>`),
  // A page with a headline and a call to action.
  hero: draw(BLACK, (s, f, p) => `<rect x="0" y="2" width="24" height="20" rx="4.5" ${p}/><rect x="4" y="6" width="16" height="3.2" rx="1.6" ${s}/><rect x="6.5" y="11" width="11" height="2.2" rx="1.1" ${f}/><rect x="8" y="15.5" width="8" height="3.6" rx="1.8" ${s}/>`),
  // Two counter cells.
  ticker: draw(BLACK, (s, f) => `<rect x="0" y="3" width="11" height="18" rx="3.2" ${f}/><rect x="13" y="3" width="11" height="18" rx="3.2" ${s}/><path d="m4.3 9.2 2-1.4V16" stroke="INK" stroke-width="2.2"/><path d="M16.3 9.9a2.2 2.2 0 0 1 4.4 0c0 2.3-4.4 3.7-4.4 6.1h4.4" stroke="#fff" stroke-width="2.2"/>`),
  // A centre with two satellites.
  orbiting: draw(BLACK, (s) => `<circle cx="12" cy="12" r="10" stroke="INK" stroke-opacity=".28" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" ${s}/><circle cx="19.5" cy="5.4" r="3.2" ${s}/><circle cx="3.8" cy="17.7" r="2.3" ${s}/>`),
};
