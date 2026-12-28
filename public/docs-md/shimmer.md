# Shadcn Shimmer Button 
A button and text utility with a shimmer highlight that sweeps across the label. The effect is pure CSS, follows the text color, and works with the same `shimmer` classes as shadcn/ui.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/shimmer/shimmer-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

## Color

Use `shimmer-color-` to set the highlight color. It accepts theme colors with an optional opacity modifier, or any arbitrary color.

## Preview

Interactive component preview available in the web version.

## Code

## Duration

Use `shimmer-duration-` to set one sweep in milliseconds. The default is 2000.

## Preview

Interactive component preview available in the web version.

## Code

## Spread

Use `shimmer-spread-` to set the width of the highlight band on the spacing scale, or an arbitrary value like `shimmer-spread-[5rem]`.

## Preview

Interactive component preview available in the web version.

## Code

## Angle

Use `shimmer-angle-` to tilt the highlight band. The default is 20 degrees.

## Preview

Interactive component preview available in the web version.

## Code

## Reverse

Use `shimmer-reverse` to sweep in the opposite direction. In right-to-left layouts the sweep already follows the reading direction.

## Preview

Interactive component preview available in the web version.

## Code

## Play Once

Use `shimmer-once` to play a single sweep, useful as a reveal when content finishes loading.

## Preview

Interactive component preview available in the web version.

## Code

## Disabling the Shimmer

Use `shimmer-none` to turn the effect off. It works in any class order, so it is handy for responsive or state-based styles.

## Preview

Interactive component preview available in the web version.

## Code

## Props

### ShimmerButton

Also accepts every native `button` prop.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "ghost"` | `"default"` | Button look |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Button height and padding |
| `shimmerClassName` | `string` | - | Shimmer utilities for the label, such as `shimmer-duration-1000` |
| `asChild` | `boolean` | `false` | Render your own element, such as a link. The label is not wrapped, so add `shimmer` to your own text |
| `className` | `string` | - | Classes for the button |

## Accessibility

- When the user prefers reduced motion, the animation turns off and the text renders normally.
- The shimmer is only decoration, so it does not change the text a screen reader reads.
- For loading text such as "Generating response", put `role="status"` on the element so the change is announced.
- The effect uses `background-clip: text` and relative color syntax. Browsers without them show plain text.

---

**Component Path:** `shimmer/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
