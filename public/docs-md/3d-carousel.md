# Shadcn 3D Carousel 

A ring of images that turns in 3D space. Drag it to spin it, and it keeps turning with momentum. It tilts a little as the mouse moves up and down, and spins slowly by itself when left alone. It works with the keyboard and touch, shrinks to fit narrow containers, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/3d-carousel/3d-carousel-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/3d-carousel/examples/controls.tsx`

## Compact

Change `radius`, `cardWidth` and `cardHeight` for a smaller ring. A larger `speed` spins faster.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/3d-carousel/examples/compact.tsx`

## Accessibility

- It is a region with the `carousel` role description, and it can be focused. Arrow Left and Arrow Right turn the ring one image.
- Give each image `alt` text, or a `title`.
- Under `prefers-reduced-motion`, it does not spin by itself or tilt, and the buttons move the ring in one step. Dragging still works.
- The auto spin pauses while the pointer is over the carousel or it has keyboard focus, and the animation pauses while it is off screen.

## Props

| Prop           | Type                                   | Default         | Description                                          |
| -------------- | -------------------------------------- | --------------- | ---------------------------------------------------- |
| `items`        | `(string \| { src, alt?, title? })[]`   | sample images   | The images                                           |
| `radius`       | `number`                               | `240`           | Distance from the center to each card, in pixels     |
| `cardWidth`    | `number`                               | `180`           | Card width in pixels                                 |
| `cardHeight`   | `number`                               | `240`           | Card height in pixels                                |
| `autoRotate`   | `boolean`                              | `true`          | Spin by itself after 2 seconds with no interaction   |
| `speed`        | `number`                               | `5`             | Degrees per second of the idle spin                  |
| `showControls` | `boolean`                              | `false`         | Show previous and next buttons                       |
| `label`        | `string`                               | `'3D carousel'` | Accessible name                                      |

---

**Component Path:** `3d-carousel/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
