# Shadcn Status Badge 

Badges show small labels, counts, status indicators or metadata. Use them for statuses, categories, tags and notification counts. Built with React and Tailwind CSS, with semantic colors that follow your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/badge-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-sizes.tsx`

### Variants

The `variant` prop picks the style: `default`, `secondary`, `success`, `warning`, `destructive`, `info`, `outline`, `ghost` and `link`. Colors come from your theme tokens.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-variants.tsx`

### With Icons

Add an icon before or after the text with `leadingIcon` and `trailingIcon`. Icons are sized to 12px and the padding adjusts on the icon side.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-icons.tsx`

### Status Dot

Set `dot` to show a colored status dot, or `dot="pulse"` for a live, pulsing dot. The dot takes the badge's text color.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-status.tsx`

### Removable

Pass `onRemove` to show a remove button, useful for tags and filters. Give it a clear `removeLabel` for screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-removable.tsx`

### Custom

Use `className` for one-off styles such as square corners, gradients or a notification count on another element.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/badge/examples/badge-custom.tsx`

## API Reference

### Badge

Extends the `span` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'destructive' \| 'info' \| 'outline' \| 'ghost' \| 'link'` | `'default'` | Sets the badge style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | Sets the badge size |
| `leadingIcon` | `React.ReactNode` | - | Icon before the text |
| `trailingIcon` | `React.ReactNode` | - | Icon after the text |
| `dot` | `boolean \| 'pulse'` | `false` | Shows a status dot before the text (replaces `leadingIcon`) |
| `onRemove` | `(event) => void` | - | Shows a remove button after the text (replaces `trailingIcon`) |
| `removeLabel` | `string` | `'Remove'` | Accessible name of the remove button |
| `className` | `string` | - | Additional CSS classes |
| `children` | `React.ReactNode` | - | Badge content |

`badgeVariants` is also exported, so other elements, such as a link, can use the badge style: `className={badgeVariants({ variant: "outline" })}`.

## Notes

- Icons are sized to 12px automatically unless they set their own `size-*` class.
- The pulsing dot stops for users who prefer reduced motion.
- All standard `span` attributes are supported.

---

**Component Path:** `badge/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
