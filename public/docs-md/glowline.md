# Shadcn Glow Line Effect 

A thin neon line with a soft glow, horizontal or vertical, in any color. It can pulse or send a bright spot along the line, and it works as an absolute decoration or as a normal line in your layout.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glowline/glowline-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glowline/examples/vertical.tsx`

### Card Edge

Leave out `position` and the line takes its place in the layout, here as the top edge of a card, in your theme color.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/glowline/examples/card-edge.tsx`

## API Reference

### GlowLine

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction of the line |
| `position` | `string` | - | CSS offset such as `'50%'`. Makes the line absolute inside a `relative` parent. Without it the line sits in the flow |
| `color` | `string` | `'var(--primary)'` | Any CSS color, including variables |
| `thickness` | `number` | `1` | Core line thickness in px |
| `glow` | `number` | `0.8` | Glow strength from 0 to 1 |
| `animation` | `'none' \| 'pulse' \| 'sweep'` | `'none'` | `pulse` breathes, `sweep` sends a bright spot along the line |
| `fade` | `boolean` | `true` | Fade both ends to transparent |
| `className` | `string` | - | Additional classes |

## Accessibility

- The line is purely decorative: it is hidden from screen readers and ignores the pointer.
- Animations stop for people who prefer reduced motion.
- Do not use the line to carry meaning, such as a status. Pair it with text.

---

**Component Path:** `glowline/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
