# Shadcn Divider 

A line that separates content, with an optional label in the middle. It follows your theme's border color and has no built-in margin, so you decide the spacing.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/divider/divider-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/divider/examples/variants.tsx`

### Vertical

Use a vertical divider between links, or with a label between two blocks.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/divider/examples/vertical.tsx`

## API Reference

### Divider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction of the line |
| `variant` | `'solid' \| 'dashed' \| 'dotted' \| 'gradient'` | `'solid'` | Line style. `gradient` fades out at both ends |
| `thickness` | `number` | `1` | Line thickness in px |
| `color` | `string` | theme border | Any CSS color, for example `var(--primary)` |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Where the label sits, when there are children |
| `decorative` | `boolean` | `true` | Hide from screen readers. Set `false` for a real separator |
| `children` | `ReactNode` | - | Optional label shown in the line |
| `className` | `string` | - | Classes for the root, for example `my-6` |

`dividerVariants` is also exported if you want the line styles on your own element.

## Accessibility

- By default the divider is decorative and ignored by screen readers. Pass `decorative={false}` when it marks a real change of topic, and it becomes a `separator` with its orientation.
- The lines are hidden from assistive technology. A label stays readable text.
- Label and lines use theme colors, so contrast follows your light and dark themes.

---

**Component Path:** `divider/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
