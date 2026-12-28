# Shadcn Moving Grid Background 

A grid of thin lines or dots that slowly slides behind your content. It can move in any of eight directions at any speed, shifts a little with the pointer for a feeling of depth, and can have a soft coloured light in the middle and edges that fade out. It uses your theme colours, so it works in light and dark mode. The movement uses the graphics card and not repainting, it pauses when it is scrolled out of view, it stops for reduced motion, and it has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/moving-grid/moving-grid-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/moving-grid/examples/dots.tsx`

## Speed, Size And Stillness

`duration` is how many seconds the grid takes to move by one cell, so a smaller number is faster. `cellSize` changes the size of the cells. With `duration={0}`, the grid stays still. Set `glow={null}` to remove the coloured light.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/moving-grid/examples/directions.tsx`

## Accessibility

- The grid and the glow are decoration. They are hidden from screen readers and never take clicks.
- Under `prefers-reduced-motion`, the grid does not move and does not follow the pointer.
- The grid is quiet by default (low contrast lines), so text on top stays readable. If you make the lines stronger, check the contrast of your text.
- It pauses when it is not on screen, which saves battery.

## Props

### MovingGrid

It also accepts every normal `div` prop.

| Prop        | Type                      | Default                                   | Description                                                      |
| ----------- | ------------------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| `cellSize`  | `number`                  | `40`                                      | Size of one cell, in px                                          |
| `variant`   | `"lines" \| "dots"`       | `"lines"`                                 | Lines or dots                                                    |
| `color`     | `string`                  | your text colour at 14%                   | Colour of the lines or dots, any CSS colour                      |
| `thickness` | `number`                  | `1`                                       | Line width, or dot radius, in px                                 |
| `duration`  | `number`                  | `4`                                       | Seconds to move by one cell. `0` keeps it still                  |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "up-left" \| "up-right" \| "down-left" \| "down-right"` | `"down-right"` | Which way the grid moves |
| `parallax`  | `number`                  | `12`                                      | How far the grid follows the pointer, in px. `0` turns it off    |
| `glow`      | `string \| null`          | `"#06b6d4"`                               | Colour of the light in the middle. `null` for none               |
| `fade`      | `boolean`                 | `true`                                    | Fade the grid towards the edges                                  |
| `className` | `string`                  | None                                         | Classes for the box, such as its height                          |

## Upgrading

The old file exported a page called `GridBackgroundView`, with a full-screen dark box. It is now `MovingGrid`, the default export of `moving-grid.tsx`, and the page demo is `moving-grid-view.tsx`.

- You now pass your content as children and set the size with `className`. The demo no longer uses `h-screen`.
- The grid colours come from your theme. Before, the lines were fixed white and the box was fixed dark blue.
- The pointer effect now works inside the box, not on the whole window, and it does not re-render React on every move.
- The movement now uses the graphics card, not background repainting, so it is smoother.
- New props: `cellSize`, `variant`, `color`, `thickness`, `duration`, `direction`, `parallax`, `glow` and `fade`.
- The animation is no longer added with a loose style tag in the page. It also pauses off screen and stops for reduced motion.
- The glow no longer uses a 150px blur filter. It is a plain gradient, which is cheaper to draw.

---

**Component Path:** `moving-grid/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
