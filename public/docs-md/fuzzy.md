# Shadcn Fuzzy Text Effect 

Text drawn on a canvas and shaken sideways, row by row, for a fuzzy, glitchy look. The shake grows when you hover or focus it. It follows your theme color, has no dependencies, and stays still for people who prefer reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/fuzzy/fuzzy-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/fuzzy/examples/theme-color.tsx`

## Always Fuzzy

Set `interactive={false}` for a constant shake that ignores hover and focus. It works well for error pages.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/fuzzy/examples/always-fuzzy.tsx`

## Accessibility

- The canvas has `role="img"` and the text as its `aria-label`.
- With `interactive`, the canvas can be focused with the keyboard and shakes on focus.
- Under `prefers-reduced-motion` the text is drawn once and does not move.
- Drawing pauses while the text is off screen.

## Props

| Prop             | Type               | Default          | Description                                           |
| ---------------- | ------------------ | ---------------- | ----------------------------------------------------- |
| `text`           | `string`           | None                | The text to draw                                      |
| `fontSize`       | `number`           | `96`             | Font size in pixels. Shrinks to fit narrow containers |
| `fontWeight`     | `number \| string` | `800`            | Font weight                                           |
| `fontFamily`     | `string`           | parent font      | Any CSS font family                                   |
| `color`          | `string`           | current color    | Any CSS color                                         |
| `baseIntensity`  | `number`           | `4`              | Shake in pixels while idle                            |
| `hoverIntensity` | `number`           | `18`             | Shake in pixels on hover or focus                     |
| `fps`            | `number`           | `30`             | Maximum redraws per second                            |
| `interactive`    | `boolean`          | `true`           | Raise the shake on hover and focus                    |

---

**Component Path:** `fuzzy/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
