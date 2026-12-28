# Shadcn Neon Gradient Card 

A wrapper that gives any content a slowly moving gradient border with a soft neon glow behind it. The glow gets brighter when the card is hovered or when focus is inside it. It has four colour presets, takes your own colours, and lets you set the border width, the corner radius and how strong the glow is. It uses your theme for the card surface, has no dependencies, and stops moving when the visitor asks for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient/gradient-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient/examples/presets.tsx`

## Custom Colours And Glow

Pass your own list of CSS colours, such as `colors={["#22d3ee", "#a78bfa"]}`. `glow` is `"none"`, `"soft"` (default) or `"strong"`. Use `animated={false}` for a still border, and `duration` to make the loop slower or faster.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient/examples/custom.tsx`

## Accessibility

- The border and glow are decoration only and are hidden from screen readers.
- Under `prefers-reduced-motion`, the gradient does not move and the glow does not fade.
- The glow also brightens when focus is inside the card, not only on hover.
- Contrast depends on your content and your theme, not on the gradient. The gradient sits only on the border.

## Props

### Gradient

It also accepts every normal `div` prop.

| Prop          | Type                                     | Default   | Description                                                       |
| ------------- | ---------------------------------------- | --------- | ----------------------------------------------------------------- |
| `colors`      | `"neon" \| "sunset" \| "ocean" \| "forest" \| string[]` | `"neon"`  | A preset, or your own CSS colours                                 |
| `borderWidth` | `number`                                 | `2`       | Thickness of the border, in px                                    |
| `radius`      | `number`                                 | `12`      | Corner radius, in px                                              |
| `glow`        | `"none" \| "soft" \| "strong"`           | `"soft"`  | Strength of the glow behind the card                              |
| `hoverGlow`   | `boolean`                                | `true`    | Brighten the glow on hover and focus                              |
| `animated`    | `boolean`                                | `true`    | Move the gradient                                                 |
| `duration`    | `number`                                 | `4`       | Seconds for one loop                                              |
| `surface`     | `boolean`                                | `true`    | Give the inside a theme background                                |
| `className`   | `string`                                 | None         | Classes for the outer element, such as width                      |

`gradientPresets` is also exported, if you want the colour lists.

## Upgrading

`Gradient` is still the default export, and it still wraps any content. Changes you will see:

- The animation is no longer added to the page with a script. It now ships with the component and stops for reduced motion.
- New props: `colors`, `borderWidth`, `radius`, `glow`, `hoverGlow`, `animated`, `duration` and `surface`. Before, you had to edit the gradient classes in the file.
- The inside now has a theme background by default. If you already give your content a background, set `surface={false}`.
- The border no longer relies on `-inset-2` classes you could not change, and the glow now also appears for keyboard focus.

---

**Component Path:** `gradient/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
