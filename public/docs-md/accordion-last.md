# Shadcn Fancy Accordion 

An accordion where every question is its own card. A numbered badge fills with an accent color when its item opens, an accent bar grows down the side, and a soft glow lights the card. Cards lift a little on hover. Choose one open item or several, pick an accent color, and use your own icons in the badge. It follows your theme in light and dark mode and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion-last/accordion-last-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion-last/examples/accents.tsx`

## Icons, Multiple Open And Disabled

Give an item a `badge` to show an icon instead of its number. `type="multiple"` lets items open independently. An item with `disabled` can not be opened. Set `numbered={false}` to hide the badge on items without one.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion-last/examples/badges.tsx`

## Controlled

Use `value` and `onValueChange` to control which items are open. `value` is always a list of ids, also in `single` mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/accordion-last/examples/controlled.tsx`

## Accessibility

- Each header is a `button` inside a heading, with `aria-expanded` and `aria-controls`. Each panel is a `region` labelled by its header.
- Up and Down arrows move between headers, Home and End jump to the first and last. Enter and Space open or close.
- Closed panels are removed from the Tab order.
- The badge is decoration. The question text is the label.
- Under `prefers-reduced-motion`, cards change without animation.
- Keep enough contrast between white badge text and your accent color.

## Props

### FancyAccordion

| Prop            | Type                                                                  | Default     | Description                                      |
| --------------- | --------------------------------------------------------------------- | ----------- | ------------------------------------------------ |
| `items`         | `FancyAccordionItem[]`                                                | None           | The items                                        |
| `type`          | `"single" \| "multiple"`                                              | `"single"`  | One open item at a time, or several              |
| `collapsible`   | `boolean`                                                             | `true`      | In `single` mode, allow closing the open item    |
| `value`         | `string[]`                                                            | None           | Open item ids, for controlled use                |
| `defaultValue`  | `string[]`                                                            | `[]`        | Item ids open at first                           |
| `onValueChange` | `(value: string[]) => void`                                           | None           | Called when the open items change                |
| `accent`        | `"primary" \| "blue" \| "violet" \| "emerald" \| "rose" \| "amber"`  | `"primary"` | Color of the badge, bar and glow                 |
| `numbered`      | `boolean`                                                             | `true`      | Show 01, 02, 03 in the badge                     |
| `className`     | `string`                                                              | None           | Classes for the root element                     |

### FancyAccordionItem

| Prop       | Type         | Description                                   |
| ---------- | ------------ | --------------------------------------------- |
| `id`       | `string`     | Unique id. Defaults to the item's position    |
| `title`    | `ReactNode`  | Header text                                   |
| `content`  | `ReactNode`  | Panel content                                 |
| `badge`    | `ReactNode`  | Replaces the number, for example an icon      |
| `disabled` | `boolean`    | Cannot be opened                              |

---

**Component Path:** `accordion-last/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
