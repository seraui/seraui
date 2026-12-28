# Shadcn Retro Accordion 

A stack of boxes with thick black borders and hard shadows. Each box has a header you click to open it. The open header turns to the accent colour, the plus sign turns into a minus, and the box sinks a little into its shadow. It can keep one item open or several, it can be controlled by your code, and items can be disabled. It works fully with the keyboard, follows your theme (black borders in light mode, white in dark mode), has no dependencies, and the movement stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-accordion/retro-style-accordion-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-accordion/examples/multiple.tsx`

## Controlled

Pass `value` and `onValueChange` to control it from your code. With `collapsible={false}`, one item always stays open. This example moves to the next step with a button.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-accordion/examples/controlled.tsx`

## Keyboard

| Key                   | What it does                                  |
| --------------------- | --------------------------------------------- |
| `Tab`                 | Moves to the next header                      |
| `Enter` / `Space`     | Opens or closes the focused item              |
| `ArrowDown` / `ArrowUp` | Moves to the next or previous header, and wraps around |
| `Home` / `End`        | Moves to the first or the last header         |

## Accessibility

- Each header is a real `button` with `aria-expanded` and `aria-controls`. It sits inside a heading (level 3 by default, set with `level` on `AccordionTrigger`).
- Each panel is a `region` labelled by its header. Closed panels are `inert`, so their links and buttons cannot be focused or read.
- Disabled items use the native `disabled` attribute, so they are skipped by Tab and the arrow keys.
- The open state is shown by the header colour, the sign and the movement, so it does not rely only on colour.
- Under `prefers-reduced-motion`, the panels open without sliding, and the box does not move.

## Props

### Accordion

It also accepts every normal `div` prop.

| Prop            | Type                              | Default    | Description                                                     |
| --------------- | --------------------------------- | ---------- | --------------------------------------------------------------- |
| `type`          | `"single" \| "multiple"`          | `"single"` | One open item, or several                                       |
| `collapsible`   | `boolean`                         | `true`     | With `single`, whether the open item can be closed              |
| `value`         | `string \| null` or `string[]`    | None          | Open item(s), for a controlled accordion                        |
| `defaultValue`  | `string \| null` or `string[]`    | None          | Starting open item(s)                                           |
| `onValueChange` | `(value) => void`                 | None          | Called with the new value (a list for `multiple`)               |
| `accent`        | `"green" \| "pink" \| "yellow" \| "blue" \| "purple" \| "orange" \| string` | `"green"` | Colour of the open header and the plus sign |
| `className`     | `string`                          | None          | Classes, such as the width                                      |

### AccordionItem

| Prop        | Type      | Default | Description                         |
| ----------- | --------- | ------- | ----------------------------------- |
| `value`     | `string`  | None       | A unique value for this item        |
| `disabled`  | `boolean` | `false` | Stop this item from being opened    |
| `className` | `string`  | None       | Classes for the box                 |

### AccordionTrigger And AccordionContent

`AccordionTrigger` takes the normal `button` props, plus `level` (2 to 6) for the heading level. `AccordionContent` takes the normal `div` props, and its `className` goes on the padded area inside. `RetroAccordion`, `RetroAccordionItem`, `RetroAccordionTrigger` and `RetroAccordionContent` are the same parts under longer names, and `retroAccordionAccents` is exported too.

## Upgrading

The four part names and the file stay the same, so your imports keep working.

- The accordion no longer sets `max-w-lg` and centers itself. Give it a width with `className`. This lets it fit your layout.
- New: `type="multiple"`, `collapsible`, `value` and `onValueChange`, `accent`, `disabled` items, and the `level` prop.
- The arrow keys, Home and End now move between headers. Before, only Tab worked.
- Closed panels are now `inert`, so their content can no longer be reached by Tab while hidden.
- The chevron became a plus/minus sign in an accent box, and the open box sinks into its shadow.
- The fixed colours are replaced by `accent`, and the borders and shadow follow your theme, as in the Retro Button and Retro Card.
- The demo is now `retro-style-accordion-view.tsx` (was `retro-style-accordion-demo.tsx`).

---

**Component Path:** `retro-style-accordion/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
