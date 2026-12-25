# Shadcn Color Palette 

Make a palette from one base colour. Pick a colour, then choose a 50 to 950 scale like Tailwind's, or a colour harmony (complementary, split, analogous, triadic or tetradic). Every swatch shows its contrast with its own text colour, copies as HEX, RGB or HSL when you press it, and the whole palette exports as CSS variables, a Tailwind `@theme` block or JSON. The colour maths is written inside the component, so there is no colour library to install. Twenty built-in palettes are included for when you want a starting point without picking a base colour.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/colorpalette/colorpalette-view.tsx`

Your base colour is always one of the swatches, so the scale matches what you picked.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/colorpalette/examples/swatches.tsx`

## Built-in Palettes

Twenty ready-made palettes ship with the component. `presetPalettes` lists each name and its colours, and `presetPaletteGroups(preset)` turns one into the groups `ColorPalette` and `exportPalette` take, so a preset copies and exports like a generated palette.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/colorpalette/examples/presets.tsx`

## Use the Palette

Turn off the menus and the export with `showControls` and `showExport`, and use `onColorChange` to colour your own page from the shades.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/colorpalette/examples/brand.tsx`

## Helpers

The colour functions are exported, so you can use them without the component.

```tsx

const groups = generatePalette("#0EA5E9", "shades");
exportPalette(groups, "tailwind"); // "@theme { --color-brand-50: #F0F9FF; ... }"
contrastRatio("#FFFFFF", "#0EA5E9"); // 2.77
parseHex("0ea5e9"); // "#0EA5E9"
presetPalettes.length; // 20
presetPaletteGroups(presetPalettes[0]); // the Ocean palette, as groups
exportPalette(presetPaletteGroups(presetPalettes[0]), "css"); // ":root { --brand-ocean-1: #073B4C; ... }"
```

## Accessibility

- Every swatch is a button, so it works with a keyboard and touch. Its label says the name and value and that it copies.
- The contrast badge shows the best of white or dark text on each swatch, as a WCAG ratio: AAA from 7, AA from 4.5, AA Large from 3, otherwise Low. It is also written as text, not only colour.
- Inputs have labels. A wrong hex value is marked `aria-invalid` and explained in text.
- The copy result and the count of passing swatches are announced as a status message. Movement is switched off when the user prefers reduced motion.

## Props

### ColorPaletteGenerator

| Prop | Type | Default | Description |
|---|---|---|---|
| defaultColor | string | "#8B5CF6" | The first base colour, as hex. |
| defaultHarmony | "shades", "complementary", "split", "analogous", "triadic" or "tetradic" | "shades" | The first harmony. |
| defaultFormat | "hex", "rgb" or "hsl" | "hex" | The first value format on the swatches. |
| showControls | boolean | true | Show the harmony and format menus. |
| showExport | boolean | true | Show the export box. |
| onColorChange | (hex: string) => void | None | Called when the base colour changes. |

### ColorPalette

| Prop | Type | Default | Description |
|---|---|---|---|
| groups | PaletteGroup[] | None | The swatches to show, in groups. |
| format | "hex", "rgb" or "hsl" | "hex" | The value a swatch shows and copies. |
| showContrast | boolean | true | Show the contrast badge. |
| onCopy | (value, swatch) => void | None | Called after a swatch is copied. |

## Upgrading

- The `tinycolor2` package is no longer needed. The colour maths is inside the file.
- The page is now the `ColorPaletteGenerator` component (the default export is the same), with `ColorPalette`, `generatePalette` and `exportPalette` also exported.
- The "shades" harmony is now a real 50 to 950 scale that includes your base colour, instead of lighter and more grey copies.
- Contrast is measured for the text on each swatch (before: against white only).
- The export dialog and pop-up messages are replaced by an export box and a status line. Tailwind export is now a v4 `@theme` block.
- Swatches are buttons and work with a keyboard.

---

**Component Path:** `colorpalette/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
