# Shadcn Letter Glitch 

A canvas background of random letters, numbers and symbols that keep changing color. Put your own content on top, change the characters and colors, and it pauses when off screen. It has no dependencies and is hidden from screen readers, since it is decoration.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/letter-glitch/letter-glitch-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/letter-glitch/examples/with-text.tsx`

## Custom Characters And Colors

Use `characters` for your own set, such as binary. Set `smooth={false}` to switch colors instead of fading, and `background` to change the base color.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/letter-glitch/examples/custom.tsx`

## Accessibility

- The canvas is decorative and hidden with `aria-hidden`. Content you pass as `children` stays readable.
- Under `prefers-reduced-motion`, one still frame is drawn and nothing moves.
- Keep text on top high contrast, and use `centerVignette` when the background is busy.

## Props

| Prop             | Type        | Default                           | Description                                          |
| ---------------- | ----------- | --------------------------------- | ---------------------------------------------------- |
| `colors`         | `string[]`  | `['#2b4539','#61dca3','#61b3dc']` | CSS colors the letters fade between (hex, rgb, hsl, names) |
| `speed`          | `number`    | `50`                              | Milliseconds between batches of changes. Lower is faster |
| `smooth`         | `boolean`   | `true`                            | Fade between colors instead of switching             |
| `characters`     | `string`    | letters, digits, symbols          | Characters to draw                                   |
| `fontSize`       | `number`    | `16`                              | Font size in pixels                                  |
| `outerVignette`  | `boolean`   | `true`                            | Fade the edges into the background                   |
| `centerVignette` | `boolean`   | `false`                           | Darken the middle for content on top                 |
| `background`     | `string`    | `'#000'`                          | Background and vignette color                        |
| `children`       | `ReactNode` | None                                 | Content centered on top of the letters               |

---

**Component Path:** `letter-glitch/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
