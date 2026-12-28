# Shadcn Multi-Select Dropdown 

A field where people pick several options from a list. The picks show as chips that can be removed, and typing filters the list. It can group options, show a description and an icon on each one, limit how many can be chosen, show "+N more" when there are many chips, clear everything with one button, and send its values with a normal form. It follows the combobox pattern for screen readers, works fully with the keyboard, uses your theme, and has no dependencies. This one component replaces the four separate multi-selects the page used to have.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/multiselector/multiselector-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/multiselector/examples/groups.tsx`

## Limits

`maxSelected` stops more than that many picks. The other options turn grey, and the list shows "2 of 3 selected". `maxCount` shows only that many chips, then "+N more", so the field does not grow forever.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/multiselector/examples/limit.tsx`

## In A Form

Set `name`, and each picked value is sent as a hidden input with that name. Use `invalid` to show the error style, and show your message next to the field.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/multiselector/examples/form.tsx`

## Keyboard

| Key                  | What it does                                  |
| -------------------- | --------------------------------------------- |
| Type                 | Filters the list and opens it                 |
| `ArrowDown` / `ArrowUp` | Opens the list, then moves between options |
| `Home` / `End`       | First or last option                          |
| `Enter`              | Picks or removes the highlighted option       |
| `Backspace`          | With an empty search, removes the last chip   |
| `Escape`             | Closes the list                               |
| `Tab`                | Closes the list and moves on                  |

## Accessibility

- The input is a `combobox`, with `aria-expanded`, `aria-controls` and `aria-activedescendant`, and the list is a `listbox` with `aria-multiselectable`. Each option has `aria-selected`.
- Focus stays in the input while you move through the list, so typing always works.
- Chip remove buttons and the clear button have labels such as "Remove React". The chips can be removed with Backspace, so they are not Tab stops.
- `invalid` sets `aria-invalid`. Disabled and limited options set `aria-disabled`.
- The limit text is a live region, so changes are announced.

## Props

### MultiSelect

| Prop                | Type                         | Default                | Description                                            |
| ------------------- | ---------------------------- | ---------------------- | ------------------------------------------------------ |
| `options`           | `MultiSelectOption[]`        | None                      | The list: `value`, `label`, and optional `description`, `icon`, `group`, `disabled` |
| `value`             | `string[]`                   | None                      | Picked values, for a controlled field                  |
| `defaultValue`      | `string[]`                   | `[]`                   | Starting values, for an uncontrolled field             |
| `onValueChange`     | `(value: string[]) => void`  | None                      | Called when the picks change                           |
| `placeholder`       | `string`                     | `"Select options..."`  | Text when nothing is picked                            |
| `searchPlaceholder` | `string`                     | `"Search..."`          | Text of the search once something is picked            |
| `emptyText`         | `string`                     | `"No options found."`  | Text when the filter finds nothing                     |
| `maxCount`          | `number`                     | None                      | Show at most this many chips, then "+N more"           |
| `maxSelected`       | `number`                     | None                      | Most picks allowed                                     |
| `clearable`         | `boolean`                    | `true`                 | Show the clear-all button                              |
| `disabled`          | `boolean`                    | `false`                | Turn the field off                                     |
| `invalid`           | `boolean`                    | `false`                | Show the error style and set `aria-invalid`            |
| `name`              | `string`                     | None                      | Name for hidden form inputs                            |
| `id`                | `string`                     | None                      | `id` of the input, for a ``             |
| `aria-label`        | `string`                     | None                      | Label for screen readers when you have no visible one  |
| `className`         | `string`                     | None                      | Classes for the outer element, such as width           |

## Upgrading

The page had four separate files (`multiselector1` to `multiselector4`) with fixed lists inside, and each demo drew its own heading and used the old slate colours. They are now one `MultiSelect` that takes your `options`. The coloured tags, skills and categories of the old demos are done with `icon`, `description` and `group`.

- You now pass `options`, and control the field with `value` and `onValueChange`.
- Picked options now stay in the list with a check box, so you can remove them there too. Before, they disappeared from the list.
- Keyboard and screen reader support is complete, and the list no longer breaks on an empty result.
- It follows your theme, and it no longer adds a global style tag.
- The old export was a page with its own title. The default export is now the field itself.

---

**Component Path:** `multiselector/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
