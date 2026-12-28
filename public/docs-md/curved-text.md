# Shadcn Curved Text 

Text that loops along a curve, like a banner on a wave. It is drawn as SVG, so it stays sharp on every screen, follows your text color and font, and fills the width of its container. People can drag it, and it keeps drifting the way they threw it. It has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/curved-text/curved-text-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/curved-text/examples/smile.tsx`

## Fixed

Turn off dragging with `interactive={false}`, and change the gap between repeats with `separator`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/curved-text/examples/static.tsx`

## Accessibility

- The text is added once for screen readers. The moving SVG copy is hidden from them.
- Under `prefers-reduced-motion`, the text doesn't move. Dragging still works.
- The animation pauses while the text is off screen.
- Dragging works with a mouse or finger. Vertical swipes still scroll the page.

## Props

| Prop                | Type                        | Default      | Description                                            |
| ------------------- | --------------------------- | ------------ | ------------------------------------------------------ |
| `text`              | `string`                    | None            | The text to loop                                       |
| `speed`             | `number`                    | `60`         | Pixels per second                                      |
| `curveHeight`       | `number`                    | `50`         | How far the middle rises. Negative bends it down       |
| `direction`         | `'left' \| 'right'`          | `'left'`     | Which way the text moves                               |
| `interactive`       | `boolean`                   | `true`       | Allow dragging                                         |
| `fontSize`          | `number`                    | `64`         | Font size in pixels                                    |
| `fontWeight`        | `CSSProperties['fontWeight']` | `700`      | Font weight                                            |
| `height`            | `number`                    | `200`        | Height of the area in pixels                           |
| `separator`         | `string`                    | three spaces | Text between each repeat                               |
| `onDirectionChange` | `(dir) => void`             | None            | Called when a drag changes the direction               |

---

**Component Path:** `curved-text/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
