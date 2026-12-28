# Shadcn Liquid Glass 

A glass button and a glass surface that bend the light behind them. In Chromium browsers (Chrome, Edge, Brave, Opera) the edges shift the red, green and blue of the background by different amounts, which gives the liquid look. Safari and Firefox cannot do that, so they show frosted glass (blur and saturation) instead. It needs no extra library besides `class-variance-authority`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/liquid-glass/liquid-glass-view.tsx`

Move the pointer over a button: a soft highlight follows it.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/liquid-glass/examples/card.tsx`

## Tint

`tint` takes any CSS colour and colours the glass. Use `borderRadius` for the shape.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/liquid-glass/examples/tinted.tsx`

## Browser support

- **Chromium browsers**: the full effect, with the SVG filter.
- **Safari and Firefox**: frosted glass, with `backdrop-filter` blur and saturation and a thin light border.
- Browsers without `backdrop-filter` show only the light veil.

The choice is made after the page loads, so the first paint is the frosted version and Chromium then switches to the full one.

## Performance

A backdrop filter redraws every frame while the background behind it moves. A few glass items are fine, but do not cover a whole page with them, and avoid them on top of video or on long scrolling lists. The size of the filter map follows the element through a `ResizeObserver`, so resizing is handled.

## Accessibility

- `LiquidGlassButton` is a real `button` (type `button` unless you set another), so Tab, Enter and Space work, and any attribute such as `aria-label` or `disabled` goes to it.
- Icon-only buttons need an `aria-label`.
- The focus ring is a clear outline outside the glass.
- The filter graphics are hidden from screen readers. The highlight and the press effect stop when the user prefers reduced motion.
- Check the contrast of the text on your own background. Glass can make text hard to read on a light, busy image.

## Props

### LiquidGlassButton

It takes every button attribute, and all `LiquidGlass` options below.

| Prop | Type | Default | Description |
|---|---|---|---|
| variant | "subtle", "default", "bold" or "ghost" | "default" | The look of the glass. |
| size | "sm", "md", "lg" or "icon" | "md" | Size and padding of the button. |
| textClassName | string | None | Classes for the text. The default is white with a small shadow. |
| tint | string | None | Any CSS colour, to colour the glass. |
| shine | boolean | true | Shows the highlight that follows the pointer. |

### LiquidGlass

It takes every `div` attribute.

| Prop | Type | Default | Description |
|---|---|---|---|
| variant | "subtle", "default", "bold" or "ghost" | "default" | The look of the glass. The options below change one part of it. |
| tint | string | None | Any CSS colour, to colour the glass. |
| shine | boolean | true | Shows the highlight that follows the pointer. |
| borderRadius | number | 20 | Corner radius, in pixels. |
| backgroundOpacity | number | from the look | Strength of the veil, from 0 to 1. |
| saturation | number | from the look | Colour saturation of the background. |
| distortionScale | number | from the look | How far the edges bend the light. A negative number bends inward. |
| blur | number | from the look | Blur of the edge map, in pixels. |
| displace | number | from the look | Blur of the final result, in pixels. |
| borderWidth | number | 0.07 | Width of the bending edge, as a share of the shorter side. |
| redOffset, greenOffset, blueOffset | number | from the look | Extra bend for each colour. Different values give the colour split. |

## Upgrading

- `GlassButton` is now `LiquidGlassButton`. The default export still points to it.
- The button now passes extra attributes (such as `aria-label`) to the real `button`. Before, they were lost.
- Dark mode follows the site theme (the `dark` class), not only the system setting.
- New: `LiquidGlass` for cards and panels, `tint`, `shine`, and the button now has `type="button"` by default.

---

**Component Path:** `liquid-glass/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
