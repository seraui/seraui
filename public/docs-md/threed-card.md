# Shadcn 3D Card 

A card that tilts towards your pointer, with a light that follows it and a shadow that moves the other way. Parts of the content can float above the card, so the title, badge and button have real depth. The card eases back when the pointer leaves, and it follows your theme in light and dark mode. It works with a mouse, a pen or a finger, turns off its motion for people who prefer less, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/threed-card/threed-card-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/threed-card/examples/image.tsx`

## Playground

Change the settings and hover the card. `reverse` makes the card tilt away from the pointer.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/threed-card/examples/playground.tsx`

## Minimal And Disabled

Turn off `enableGlow`, `enableShadow` and `enableParallax` for a gentle tilt. Set `disabled` to turn all motion off, for example in a list where some cards are not interactive.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/threed-card/examples/minimal.tsx`

## Accessibility

- The card is a plain container with no role of its own. Put real text, links and buttons inside, and they stay readable and focusable.
- Under `prefers-reduced-motion`, the card does not tilt, scale or glow.
- The tilt follows the pointer only. Keyboard users see the card flat, so do not rely on the effect to show information.
- Floating layers are moved in 3D only. Their text keeps its normal size and reading order.

## Props

### ThreeDCard

| Prop                 | Type              | Default     | Description                                              |
| -------------------- | ----------------- | ----------- | -------------------------------------------------------- |
| `maxRotation`        | `number`          | `10`        | Tilt in degrees when the pointer is at the card's edge   |
| `hoverScale`         | `number`          | `1.02`      | Scale while the pointer is on the card                   |
| `perspective`        | `number`          | `1000`      | Perspective distance in px. Smaller is more dramatic     |
| `reverse`            | `boolean`         | `false`     | Tilt away from the pointer                               |
| `glowOpacity`        | `number`          | `0.2`       | Strength of the light that follows the pointer, 0 to 1   |
| `glowColor`          | `string`          | `"#ffffff"` | Color of that light                                      |
| `shadowBlur`         | `number`          | `30`        | Blur of the shadow in px                                 |
| `parallaxOffset`     | `number`          | `40`        | How far a layer with `depth` 1 floats, in px             |
| `transitionDuration` | `string`          | `"0.25s"`   | How long the card takes to settle back                   |
| `backgroundImage`    | `string \| null`  | `null`      | Image that fades in behind the content on hover          |
| `enableGlow`         | `boolean`         | `true`      | The light that follows the pointer                       |
| `enableShadow`       | `boolean`         | `true`      | The shadow that moves with the tilt                      |
| `enableParallax`     | `boolean`         | `true`      | Let layers float above the card                          |
| `disabled`           | `boolean`         | `false`     | Turn all motion off                                      |
| `className`          | `string`          | None           | Classes for the outer element, such as its width         |

### ThreeDCardLayer

| Prop        | Type      | Default | Description                                                  |
| ----------- | --------- | ------- | ------------------------------------------------------------ |
| `depth`     | `number`  | `1`     | Height as a multiple of the card's `parallaxOffset`          |
| `className` | `string`  | None       | Classes for the layer                                        |

## Upgrading

`enableParallax` used to move all the content. Now only parts wrapped in `ThreeDCardLayer` float, because the old approach could not show real depth. The card also uses theme colors instead of a fixed dark gray, so give it your own background with `className` if you need it dark in light mode. The tilt is now twice as strong for the same `maxRotation`, since it is measured at the card's edge.

---

**Component Path:** `threed-card/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
