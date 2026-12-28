# Shadcn Combo Box 

A select you can type into. Typing filters the list and highlights the match; pick with the mouse or the keyboard. It handles one or many values, groups, descriptions, icons and disabled options, and follows your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/combo-box/combo-box-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/combo-box/examples/multiple.tsx`

### Groups, Descriptions and Icons

Pass objects instead of strings. `group` adds a heading, `description` a second line, `icon` an icon, and `disabled` makes an option unselectable.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/combo-box/examples/rich.tsx`

### Sizes

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/combo-box/examples/sizes.tsx`

### Error and Disabled

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/combo-box/examples/states.tsx`

## API Reference

### ComboBox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `(string \| ComboBoxOption)[]` | - | The choices |
| `multiple` | `boolean` | `false` | Allow several values |
| `value` | `string \| null` or `string[]` | - | Controlled value(s) |
| `defaultValue` | `string \| null` or `string[]` | - | Initial value(s) |
| `onValueChange` | `(value) => void` | - | Called when the selection changes |
| `placeholder` | `string` | `'Select an option...'` | Placeholder text |
| `emptyMessage` | `React.ReactNode` | `'No results found'` | Shown when nothing matches |
| `clearable` | `boolean` | `true` | Show the clear button |
| `maxChips` | `number` | `3` | Chips shown before "+N more" (multiple) |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` | Field size |
| `invalid` | `boolean` | `false` | Red error border |
| `disabled` | `boolean` | `false` | Turns the field off |
| `onSelect` | `(option: string \| null) => void` | - | Older callback, still supported (single) |

### ComboBoxOption

| Field | Type | Description |
| --- | --- | --- |
| `value` | `string` | Unique value |
| `label` | `string` | Text shown and searched |
| `description` | `string` | Second line, also searched |
| `group` | `string` | Group heading |
| `icon` | `React.ReactNode` | Icon before the label |
| `disabled` | `boolean` | Can't be selected |

## Keyboard

| Key | Action |
| --- | --- |
| `↓` / `↑` | Open the list, then move through options |
| `Home` / `End` | First / last option |
| `Enter` | Choose the highlighted option |
| `Esc` | Close the list |
| `Backspace` | Remove the last chip (multiple, empty field) |

## Accessibility

- Follows the combobox pattern: the highlighted option is announced, and selected options are marked as selected.
- Each field gets its own ids, so several combo boxes can share a page.
- Pair it with a visible `label` (via `id`) or an `aria-label`.

---

**Component Path:** `combo-box/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
