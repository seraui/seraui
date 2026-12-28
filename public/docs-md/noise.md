# Shadcn Noise Background 

A wrapper that adds a fine film grain to any background: a flat color, a gradient or your theme's card. The grain is a small tiling image made by the browser, so it costs almost nothing, and it can optionally shift like film.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/noise/noise-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/noise/examples/animated-hero.tsx`

### Theme Card

On light and dark backgrounds, a `soft-light` blend keeps the card readable and follows your theme colors.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/noise/examples/theme-card.tsx`

## API Reference

### Noise

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intensity` | `number` | `0.35` | Grain strength, from 0 to 1 |
| `grainSize` | `number` | `1` | Grain size. Larger values are coarser |
| `animated` | `boolean` | `false` | Shift the grain like film. Stops for reduced motion |
| `blend` | `'overlay' \| 'soft-light' \| 'multiply' \| 'normal'` | `'overlay'` | How the grain mixes with the background |
| `as` | `ElementType` | `'div'` | Element to render |
| `className` | `string` | - | Background, size, radius and padding |

## Accessibility

- The grain is decorative: it is hidden from screen readers and ignores the pointer, so it never blocks clicks.
- Animation stops for people who prefer reduced motion.
- Grain changes contrast a little. Keep text strong against the background, and lower `intensity` if text gets hard to read.

---

**Component Path:** `noise/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
