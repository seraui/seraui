# Shadcn Gradient Accordion 

An accordion with a gradient border on every card. At rest the border is soft. When an item opens, the gradient brightens and slides, the title takes the gradient color, the chevron fills with it, and an optional glow appears behind the card. Pick a preset or pass any CSS gradient. It follows your theme in light and dark mode and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient-accordion/gradient-accordion-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient-accordion/examples/presets.tsx`

## Custom Gradient, No Glow, Multiple Open

Pass any CSS gradient. Repeat the first color at the end, like `red, blue, red`, so the slide on open stays smooth. Set `glow={false}` for a flat border and `type="multiple"` to let items open independently. An item with `disabled` can not be opened.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient-accordion/examples/custom.tsx`

## Controlled

Use `value` and `onValueChange` to control which items are open. `value` is always a list of ids, also in `single` mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradient-accordion/examples/controlled.tsx`

## Accessibility

- Each header is a `button` inside a heading, with `aria-expanded` and `aria-controls`. Each panel is a `region` labelled by its header.
- Up and Down arrows move between headers, Home and End jump to the first and last. Enter and Space open or close.
- Closed panels are removed from the Tab order.
- Open titles use gradient text. Choose gradients with enough contrast on your card background, in light and dark mode.
- Under `prefers-reduced-motion`, cards change without animation.

## Props

### GradientAccordion

| Prop            | Type                                                          | Default     | Description                                        |
| --------------- | ------------------------------------------------------------- | ----------- | -------------------------------------------------- |
| `items`         | `GradientAccordionItem[]`                                     | None           | The items                                          |
| `type`          | `"single" \| "multiple"`                                      | `"single"`  | One open item at a time, or several                |
| `collapsible`   | `boolean`                                                     | `true`      | In `single` mode, allow closing the open item      |
| `value`         | `string[]`                                                    | None           | Open item ids, for controlled use                  |
| `defaultValue`  | `string[]`                                                    | `[]`        | Item ids open at first                             |
| `onValueChange` | `(value: string[]) => void`                                   | None           | Called when the open items change                  |
| `gradient`      | `"aurora" \| "sunset" \| "ocean" \| "forest" \| "candy" \| string` | `"aurora"`  | A preset name, or any CSS gradient                 |
| `glow`          | `boolean`                                                     | `true`      | Soft glow behind open items                        |
| `className`     | `string`                                                      | None           | Classes for the root element                       |

### GradientAccordionItem

| Prop       | Type         | Description                                   |
| ---------- | ------------ | --------------------------------------------- |
| `id`       | `string`     | Unique id. Defaults to the item's position    |
| `title`    | `ReactNode`  | Header text                                   |
| `content`  | `ReactNode`  | Panel content                                 |
| `disabled` | `boolean`    | Cannot be opened                              |

---

**Component Path:** `gradient-accordion/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
