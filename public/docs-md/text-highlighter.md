# Shadcn Text Highlighter 

A highlighter pen for text. A color sweeps across a word or phrase when it scrolls into view, on hover, on mount, or when you call it from code. It wraps across lines, takes any CSS color or gradient, and follows your theme by default. It has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text-highlighter/text-highlighter-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text-highlighter/examples/hover.tsx`

## Directions

`direction` sets where the sweep starts: `ltr`, `rtl`, `ttb` or `btt`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text-highlighter/examples/directions.tsx`

## Colors

`color` takes any CSS color or gradient, including `var(--primary)` and `color-mix()`. Without it, the highlight is a soft tint of the theme's primary color.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text-highlighter/examples/colors.tsx`

## Variants

`variant` changes the shape of the highlight. The first example above shows all three.

```tsx
Fills the whole text
Covers the lower part
A line below
```

## Controlled

With `trigger="ref"`, call `animate()` and `reset()` on the ref. `animate` can take a new direction.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text-highlighter/examples/controlled.tsx`

## Accessibility

- The text is never changed or duplicated, so screen readers read it as normal.
- Hover is a visual extra only. Don't rely on it to show important content. Use `inView`, `auto` or `ref` on touch screens.
- Under `prefers-reduced-motion`, the highlight shows at once with no sweep.
- Keep enough contrast between the highlight color and the text, in light and dark mode.

## Props

| Prop                 | Type                                        | Default                  | Description                                                    |
| -------------------- | ------------------------------------------- | ------------------------ | -------------------------------------------------------------- |
| `trigger`            | `'inView' \| 'hover' \| 'auto' \| 'ref'`     | `'inView'`               | What starts the highlight                                      |
| `direction`          | `'ltr' \| 'rtl' \| 'ttb' \| 'btt'`           | `'ltr'`                  | Where the sweep starts                                         |
| `variant`            | `'block' \| 'marker' \| 'underline'`          | `'block'`                | Shape of the highlight. Horizontal sweeps only                 |
| `color`              | `string`                                    | tint of `--primary`      | Any CSS color or gradient                                      |
| `duration`           | `number`                                    | `800`                    | Milliseconds the sweep takes                                   |
| `delay`              | `number`                                    | `0`                      | Milliseconds before it starts                                  |
| `once`               | `boolean`                                   | `true`                   | Keep the highlight. When false, it resets when out of view     |
| `amount`             | `number`                                    | `0.3`                    | Fraction of the text visible before `inView` starts            |
| `highlightClassName` | `string`                                    | None                        | Classes for the highlighted span, such as `rounded px-1`       |
| `as`                 | `React.ElementType`                         | `'span'`                 | Wrapper element                                                |
| `ref`                | `TextHighlighterRef`                        | None                        | Gives `animate(direction?)` and `reset()`                      |

---

**Component Path:** `text-highlighter/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
