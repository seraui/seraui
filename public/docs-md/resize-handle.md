# Shadcn Resize Handle 

A selection frame, like the ones in design tools, that really resizes. Drag any corner or edge, or focus the frame and use the arrow keys. The edge opposite the one you drag stays in place, because the frame keeps its starting footprint in the layout and grows over its surroundings. Whatever you put inside fills the frame, so text can scale with it. It has no dependencies and follows your theme.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/resize-handle/resize-handle-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/resize-handle/examples/corners.tsx`

## Accessibility

- The frame is focusable and has a label with its current size. The arrow keys change the size by `step` pixels, and Shift makes the step four times larger.
- The handles are for pointer and touch users. They are hidden from assistive technology, because the keyboard controls cover the same actions.
- Handles are 12 px. On touch screens, make the frame large enough that they are easy to reach.

## Props

| Prop            | Type                    | Default    | Description                                             |
| --------------- | ----------------------- | ---------- | ------------------------------------------------------- |
| `defaultWidth`  | `number`                | `360`      | Starting width in pixels                                |
| `defaultHeight` | `number`                | `140`      | Starting height in pixels                               |
| `minWidth`      | `number`                | `80`       | Smallest width                                          |
| `minHeight`     | `number`                | `48`       | Smallest height                                         |
| `maxWidth`      | `number`                | `1200`     | Largest width                                           |
| `maxHeight`     | `number`                | `800`      | Largest height                                          |
| `handles`       | `'corners' \| 'all'`    | `'all'`    | Four corner handles, or corners plus edges              |
| `showHandles`   | `'always' \| 'active'`  | `'always'` | Always visible, or only on hover and focus              |
| `step`          | `number`                | `8`        | Keyboard step in pixels                                 |
| `onResize`      | `({ width, height }) => void` | None    | Called on every size change                             |
| `className`     | `string`                | None          | Classes for the frame, such as its corner radius        |

---

**Component Path:** `resize-handle/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
