# Shadcn Magic Card Effect 

A card wrapper with a glowing border. A soft coloured light follows the pointer, lights up the 1px edge of the card, and also tints the inside a little. It works with mouse, pen and touch, and it also shows up when someone tabs into a button inside the card. You choose the colours and the size of the light. It uses your theme colours for the card, has no dependencies, and fades without motion when the visitor asks for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/magic/magic-view.tsx`

Move your pointer over the card. The light stays off until the pointer is on the card.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/magic/examples/colors.tsx`

## Spotlight And Focus

The `spotlight` prop, on by default, also tints the inside of the card with the first colour. Change its strength with `spotlightOpacity` (0 to 1), or turn it off with `spotlight={false}` to light only the border. When someone moves focus into the card with the keyboard, the light appears in the middle of the card, so the effect is not only for mouse users.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/magic/examples/features.tsx`

## Accessibility

- The light is decoration only. It is hidden from screen readers and never catches clicks.
- Keyboard focus inside the card shows the light too, but only for keyboard focus, not after a mouse click.
- Under `prefers-reduced-motion`, the light still follows the pointer, but the fade is removed.
- Text colours come from your theme, so contrast follows your design. Check the contrast of text over very bright light colours.
- The card is a plain `div`. Add `role`, `tabIndex` or a link inside it if the whole card should be clickable.

## Props

### MagicCard

It also accepts every normal `div` prop.

| Prop               | Type       | Default                                | Description                                                |
| ------------------ | ---------- | -------------------------------------- | ---------------------------------------------------------- |
| `gradientSize`     | `number`   | `350`                                  | Size of the light, in px                                   |
| `colors`           | `string[]` | violet, sky, red, pink                 | CSS colours of the light, from the centre outwards         |
| `spotlight`        | `boolean`  | `true`                                 | Also tint the inside of the card near the pointer          |
| `spotlightOpacity` | `number`   | `0.1`                                  | Strength of the inside tint, 0 to 1                        |
| `disabled`         | `boolean`  | `false`                                | Turn the effect off                                        |
| `className`        | `string`   | None                                      | Classes for the outer element, such as width and radius    |

`magicColors` is also exported, if you want the default colours.

## Upgrading

The old `MagicContainer` is still exported, now as another name for `MagicCard`, and it is also the file's default export. Changes you will see:

- The light now follows mouse, pen and touch, and uses a CSS variable instead of React state on every move, so it is lighter to run.
- The inside of the card now uses your theme colours instead of fixed white and gray, and the border colour at rest comes from your theme too.
- New props: `colors`, `gradientSize`, `spotlight`, `spotlightOpacity` and `disabled`. Before, you had to edit the gradient string in the file.
- The file is now `magic.tsx` (was `magiccard.tsx`). Your content must no longer add its own rounded background, because the card draws one.
- The demo no longer loads pictures from other sites.

---

**Component Path:** `magic/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
