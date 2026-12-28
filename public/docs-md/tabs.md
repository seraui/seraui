# Shadcn Tabs Component 

A simple tab bar with a card for its content. A line or pill slides to the selected tab, and the content fades in. It follows your theme in light and dark mode, works with the keyboard, scrolls sideways when there are many tabs, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs/tabs-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs/examples/pill.tsx`

## Icons, Badges And Disabled

Each tab can have an `icon`, a `badge` count, and be `disabled`. Disabled tabs are skipped by the arrow keys.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs/examples/icons.tsx`

## Controlled

Use `value` and `onValueChange` to control the selected tab from your own state.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs/examples/controlled.tsx`

## Accessibility

- It uses the `tablist`, `tab` and `tabpanel` roles. Each tab is linked to its panel with `aria-controls` and `aria-labelledby`.
- Arrow Left, Arrow Right, Home and End move between tabs. Only the selected tab is in the Tab order.
- The panel can be focused, so keyboard users can reach scrollable content.
- Under `prefers-reduced-motion`, the indicator and content change at once.

## Props

| Prop            | Type                                 | Default       | Description                                    |
| --------------- | ------------------------------------ | ------------- | ---------------------------------------------- |
| `items`         | `TabItem[]`                          | `[]`          | The tabs                                       |
| `value`         | `string \| number`                   | None             | Selected tab id, for controlled use            |
| `defaultValue`  | `string \| number`                   | first tab     | First selected tab id                          |
| `onValueChange` | `(id: string \| number) => void`     | None             | Called when the selection changes              |
| `variant`       | `'underline' \| 'pill'`              | `'underline'` | Style of the indicator                         |
| `fullWidth`     | `boolean`                            | `false`       | Tabs share the full width                      |
| `className`     | `string`                             | None             | Extra classes for the card                     |

### TabItem

| Prop       | Type              | Description                          |
| ---------- | ----------------- | ------------------------------------ |
| `id`       | `string \| number` | Unique id                            |
| `name`     | `string`          | Label of the tab                     |
| `content`  | `ReactNode`       | Content of the panel                 |
| `icon`     | `ReactNode`       | Shown before the name                |
| `badge`    | `number`          | Count shown after the name           |
| `disabled` | `boolean`         | Disable the tab                      |

---

**Component Path:** `tabs/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
