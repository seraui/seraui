# Shadcn Accordion 

An accordion with smooth open and close motion, optional icons, and a keyboard-friendly header on every item. Show one item at a time or several. Pick a look with `variant`, `size` and `indicator`. It follows your theme in light and dark mode and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion/accordion-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion/examples/multiple.tsx`

## Variants And Sizes

`default` is one bordered card with dividers. `separated` gives each item its own card. `flush` has only lines between items. `size` is `sm`, `default` or `lg`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion/examples/variants.tsx`

## Controlled

Use `value` and `onValueChange` to control which items are open. `value` is always a list of ids, also in `single` mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion/examples/controlled.tsx`

## Accessibility

- Each header is a `button` inside a heading, with `aria-expanded` and `aria-controls`. Each panel is a `region` labelled by its header.
- Up and Down arrows move between headers, Home and End jump to the first and last. Enter and Space open or close.
- Closed panels are removed from the Tab order, so keyboard focus never lands on hidden content.
- Under `prefers-reduced-motion`, panels open without animation.

## Props

### Accordion

| Prop            | Type                                      | Default     | Description                                          |
| --------------- | ----------------------------------------- | ----------- | ---------------------------------------------------- |
| `items`         | `AccordionItemData[]`                     | None           | The items                                            |
| `type`          | `"single" \| "multiple"`                  | `"single"`  | One open item at a time, or several                  |
| `collapsible`   | `boolean`                                 | `true`      | In `single` mode, allow closing the open item        |
| `value`         | `string[]`                                | None           | Open item ids, for controlled use                    |
| `defaultValue`  | `string[]`                                | `[]`        | Item ids open at first                               |
| `onValueChange` | `(value: string[]) => void`               | None           | Called when the open items change                    |
| `variant`       | `"default" \| "separated" \| "flush"`     | `"default"` | Look of the accordion                                |
| `size`          | `"sm" \| "default" \| "lg"`               | `"default"` | Text size and spacing                                |
| `indicator`     | `"chevron" \| "plus"`                     | `"chevron"` | Icon on the right of each item                       |
| `className`     | `string`                                  | None           | Classes for the root element                         |

### AccordionItemData

| Prop       | Type         | Description                                   |
| ---------- | ------------ | --------------------------------------------- |
| `id`       | `string`     | Unique id. Defaults to the item's position    |
| `title`    | `ReactNode`  | Header text                                   |
| `content`  | `ReactNode`  | Panel content                                 |
| `icon`     | `ReactNode`  | Icon before the title                         |
| `disabled` | `boolean`    | Cannot be opened                              |

---

**Component Path:** `accordion/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
