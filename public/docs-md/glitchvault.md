# Shadcn Glitch Vault Card 

A wrapper that fills its background with letters that light up around your pointer and fade out behind it. The effect draws on one small canvas, only runs while the pointer is over the card, and follows your theme colors.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glitchvault/glitchvault-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glitchvault/examples/project.tsx`

### Colors And Characters

Pass any CSS color, or your own `characters`, for example just `01`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glitchvault/examples/colors.tsx`

## API Reference

### GlitchVault

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `glitchColor` | `string` | `'var(--primary)'` | Any CSS color, including variables |
| `glitchRadius` | `number` | `120` | Radius around the pointer, in px |
| `characters` | `string` | letters, digits and symbols | Characters the grid is drawn with |
| `disabled` | `boolean` | `false` | Render only the children |
| `as` | `ElementType` | `'div'` | Element to render |
| `className` | `string` | - | Background, border, size and radius |

## Accessibility

- The letters are decorative: the canvas is hidden from screen readers and ignores the pointer, so buttons and links inside the card work as usual.
- The effect is off for people who prefer reduced motion. The card then shows only its content.
- The effect only reacts to a pointer. Keep every action available without it.
- The animation runs only while the pointer is over the card and while the letters fade out, then it stops.

---

**Component Path:** `glitchvault/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
