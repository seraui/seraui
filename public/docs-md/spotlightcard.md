# Shadcn Spotlight Card 

A card with a soft light that follows the pointer. The light tints the inside of the card, makes the thin border glow, and can also uncover a dot grid that is hidden everywhere else. Pick one of five colours or pass any CSS colour. It works with mouse, pen and touch, shows up when someone tabs into a button inside the card, uses your theme for the card surface, has no dependencies, and fades without motion when the visitor asks for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/spotlightcard/spotlightcard-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/spotlightcard/examples/colors.tsx`

## Border, Inside And Hidden Grid

Each part of the effect can be used on its own. `spotlight={false}` leaves only the glowing border, `border={false}` leaves only the inner light, and `reveal` adds a dot grid that shows only under the light.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/spotlightcard/examples/modes.tsx`

## A Sign-in Card

Any content works inside the card, including buttons and forms. The light stays under your content and never takes clicks.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/spotlightcard/examples/signin.tsx`

## Accessibility

- The light is decoration only. It is hidden from screen readers and never catches clicks.
- Keyboard focus inside the card shows the light too, in the middle of the card, but only for keyboard focus and not after a mouse click.
- Under `prefers-reduced-motion`, the light gently fades in at the center instead of following the pointer.
- Text colours come from your theme. Check contrast if you pick a very bright light colour for a light theme.
- The card is a plain `div`. Add a link or button inside it if the card should do something.

## Props

### SpotlightCard

It also accepts every normal `div` prop.

| Prop          | Type                                                            | Default  | Description                                           |
| ------------- | --------------------------------------------------------------- | -------- | ----------------------------------------------------- |
| `color`       | `"blue" \| "purple" \| "green" \| "red" \| "orange" \| string` | `"blue"` | A preset, or any CSS colour                           |
| `size`        | `number`                                                        | `260`    | Size of the light, in px                              |
| `spotlight`   | `boolean`                                                       | `true`   | Light up the inside of the card                       |
| `border`      | `boolean`                                                       | `true`   | Light up the border                                   |
| `reveal`      | `boolean`                                                       | `false`  | Show a dot grid under the light                       |
| `borderWidth` | `number`                                                        | `1.5`    | Thickness of the lit border, in px                    |
| `radius`      | `number`                                                        | `16`     | Corner radius, in px                                  |
| `disabled`    | `boolean`                                                       | `false`  | Turn the effect off                                   |
| `className`   | `string`                                                        | None        | Classes for the card, such as width                   |

`spotlightHues` is also exported, with the hue of each colour preset.

## Upgrading

This page used to show two different things: a sign-in card with a spinning border, and a `GlowCard`. They are now one component, `SpotlightCard`, which is the default export of `spotlightcard.tsx`. The sign-in card is an example.

- The light no longer listens to the pointer on the whole page. Each card follows only its own pointer, so many cards on one page are cheap, and touch works.
- The card no longer needs fixed sizes (`w-64 h-80`, `aspect-[3/4]`) or the `size`, `width`, `height` and `customSize` props. Set the width with `className`.
- `glowColor` is now `color` and also takes any CSS colour. The glow is no longer hue-shifted across the screen.
- The card uses your theme colours instead of white text on a dark glass, and it no longer needs a global style tag.
- New props: `size`, `spotlight`, `border`, `reveal`, `borderWidth`, `radius` and `disabled`.

---

**Component Path:** `spotlightcard/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
