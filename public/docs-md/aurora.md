# Shadcn Aurora Text 

Text filled with soft lights that drift over each other like an aurora. Pick your own colors and speed, add a soft glow, and keep the words readable for screen readers. It uses one CSS animation with no dependencies, and the gradient stays still for people who prefer reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/aurora/aurora-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/aurora/examples/glow.tsx`

## Palettes And Speed

Pass any CSS colors, including theme variables such as `var(--color-primary)`. `speed` multiplies the pace: 2 is twice as fast, 0.5 is half as fast.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/aurora/examples/palettes.tsx`

## Accessibility

- Screen readers read the text normally. The painted copy and the glow are hidden with `aria-hidden`.
- Under `prefers-reduced-motion` the gradient stays still.
- Pick colors with enough contrast against your background, since the gradient replaces the text color.

## Props

| Prop        | Type        | Default                                    | Description                                       |
| ----------- | ----------- | ------------------------------------------ | ------------------------------------------------- |
| `children`  | `ReactNode` | None                                          | The text to color                                 |
| `colors`    | `string[]`  | `['#FF0080','#7928CA','#0070F3','#38bdf8']` | Two or more CSS colors                           |
| `speed`     | `number`    | `1`                                        | Higher is faster. 1 is a ten second loop          |
| `glow`      | `boolean`   | `false`                                    | Soft blurred glow behind the text                 |
| `animate`   | `boolean`   | `true`                                     | Turn the movement off                             |
| `className` | `string`    | None                                          | Classes for the wrapper                           |

---

**Component Path:** `aurora/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
