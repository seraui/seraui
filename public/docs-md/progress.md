# Shadcn Progress Bar 

A dependency-free progress bar. It follows your theme, animates with plain CSS, supports labels, stripes and an indeterminate state, and exposes `role="progressbar"` with the right ARIA values.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/progress-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/examples/variants.tsx`

## Sizes

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/examples/sizes.tsx`

## Striped

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/examples/striped.tsx`

## Indeterminate

Pass `value={null}` when you don't know how long the task takes.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/examples/indeterminate.tsx`

## Custom Max

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/progress/examples/custom-max.tsx`

## Accessibility

- The track has `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`.
- When `value` is `null`, `aria-valuenow` is omitted and `aria-valuetext` is "Loading".
- A string `label` becomes the accessible name. Otherwise pass `aria-label`.
- Stripe and indeterminate animations stop under `prefers-reduced-motion`.

## Props

| Prop             | Type                                                           | Default     | Description                                          |
| ---------------- | -------------------------------------------------------------- | ----------- | ---------------------------------------------------- |
| `value`          | `number \| null`                                               | `0`         | Current value. `null` shows an indeterminate bar     |
| `max`            | `number`                                                       | `100`       | Maximum value                                        |
| `variant`        | `'default' \| 'gradient' \| 'success' \| 'warning' \| 'error'` | `'default'` | Fill color                                           |
| `size`           | `'sm' \| 'md' \| 'lg'`                                         | `'md'`      | Bar height                                           |
| `label`          | `ReactNode`                                                    | None           | Text above the bar                                   |
| `showValue`      | `boolean`                                                      | `false`     | Show the percentage above the bar                    |
| `striped`        | `boolean`                                                      | `false`     | Diagonal stripes on the fill                         |
| `animateStripes` | `boolean`                                                      | `true`      | Move the stripes                                     |
| `animated`       | `boolean`                                                      | `true`      | Transition width changes                             |
| `className`      | `string`                                                       | None           | Applied to the wrapper                               |

---

**Component Path:** `progress/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
