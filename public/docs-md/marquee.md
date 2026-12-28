# Shadcn Marquee Scroller 

An endless scrolling strip for logos, cards, quotes and text. It scrolls sideways or up, can reverse, pause on hover and fade at the edges. The motion is a CSS animation, so it stays smooth and uses no JavaScript or extra packages.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/marquee-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/examples/logos-rows.tsx`

### Cards

Use `pauseOnHover` so people can read a card, and `fade` to soften the edges.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/examples/cards.tsx`

### Vertical

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/examples/vertical.tsx`

### Text

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/examples/text.tsx`

### Speed

`duration` is the seconds one loop takes. Lower is faster.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/marquee/examples/speed.tsx`

## API Reference

### Marquee

Extends the `div` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `40` | Seconds for one loop; lower is faster |
| `gap` | `string` | `'1rem'` | Space between items (any CSS length) |
| `reverse` | `boolean` | `false` | Reverse the direction |
| `vertical` | `boolean` | `false` | Scroll up instead of sideways (give it a height) |
| `pauseOnHover` | `boolean` | `false` | Pause on hover or keyboard focus |
| `fade` | `boolean` | `false` | Fade out the edges |
| `repeat` | `number` | `4` | How many times the content repeats |
| `className` | `string` | - | Additional CSS classes |

## Accessibility

- Only the first copy of the content is read by screen readers; the repeats are hidden from them.
- The animation stops for users who prefer reduced motion.
- With `pauseOnHover`, it also pauses while something inside has keyboard focus.
- Don't put essential information only in a marquee: moving content is hard to read for some people.

---

**Component Path:** `marquee/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
