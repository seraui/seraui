# Shadcn Search Input 

A search field with a clear button, an optional keyboard shortcut, a loading state and a debounced `onSearch` callback. Build search panels on top of it, like the results list below, which works with the arrow keys.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/search/search-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/search/examples/basic.tsx`

### Sizes

`sm`, `default` and `lg`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/search/examples/sizes.tsx`

### Debounced Search and Loading

`onSearch` runs when typing pauses for `debounce` milliseconds, and right away on Enter. Set `loading` while results load to show a spinner.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/search/examples/debounced.tsx`

### Label, Error and Disabled

Pair it with a `label`, set `aria-invalid` for an error border, and use `disabled` to turn it off.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/search/examples/field.tsx`

## API Reference

### SearchInput

Extends the `input` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value |
| `defaultValue` | `string` | `''` | Initial value when uncontrolled |
| `onValueChange` | `(value: string) => void` | - | Called on every change |
| `onSearch` | `(value: string) => void` | - | Called after typing pauses, on Enter and on clear |
| `debounce` | `number` | `300` | Delay in ms before `onSearch` while typing |
| `shortcut` | `string` | - | Letter that focuses the field with ⌘ or Ctrl |
| `loading` | `boolean` | `false` | Shows a spinner |
| `clearable` | `boolean` | `true` | Shows the clear button when there is text |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` | Field size |
| `endContent` | `React.ReactNode` | - | Extra content at the end, e.g. a filter button |
| `wrapperClassName` | `string` | - | Classes for the outer box |

## Keyboard

| Key | Action |
| --- | --- |
| ⌘ / Ctrl + `shortcut` | Focus the field and select its text |
| `Enter` | Run `onSearch` now |
| `Esc` | Clear the text |

## Accessibility

- The field is a `searchbox`; give it a visible label or an `aria-label`.
- Pick a shortcut that does not clash with your app or the browser (for example, this site already uses ⌘K).
- The results list in the preview uses the combobox pattern: arrow keys move the highlight, Enter chooses, and screen readers announce the active option.

---

**Component Path:** `search/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
