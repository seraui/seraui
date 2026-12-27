# Shadcn Light Curtain Text 

Headline text with an aurora passing through it. Where the light falls, the letters part into fine vertical slats that slide up and throw rays above them, then settle back to solid. The curtain also opens under the pointer. It is drawn with WebGL, has no dependencies, and stops while it is off screen.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/light-curtain-text/light-curtain-text-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/light-curtain-text/examples/colors.tsx`

## Rays And Slats

`rays` sets how far the light rises, and 0 keeps it inside the letters. `slat` sets the width of one slat as a part of the font size.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/light-curtain-text/examples/shape.tsx`

## Good To Know

- The words are real text in the page, so they can be read by screen readers, found by search engines, selected and copied.
- Under `prefers-reduced-motion` it shows one still picture.
- Without WebGL, and in high contrast mode, it shows plain text.
- Each one uses its own WebGL context, and browsers allow only a limited number per page. Use it for a headline or two, not for a list.

## Props

| Prop          | Type               | Default                  | Description                                                  |
| ------------- | ------------------ | ------------------------ | ------------------------------------------------------------ |
| `children`    | `string`           | None                     | The text. `\n` starts a new line                             |
| `colors`      | `[string, string]` | `['#8c52ff', '#2a7cff']` | The two colors of the light                                  |
| `speed`       | `number`           | `1`                      | Higher is faster                                             |
| `rays`        | `number`           | `1`                      | How far the rays rise. 0 turns them off                      |
| `slat`        | `number`           | `0.0435`                 | Width of one slat, as a part of the font size                |
| `interactive` | `boolean`          | `true`                   | Open the curtain under the pointer                           |
| `className`   | `string`           | None                     | Classes for the wrapper                                      |

---

**Component Path:** `light-curtain-text/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
