# Shadcn Dock-style Tabs 

A pill-shaped tab bar where the selected tab opens up to show its label and the others stay as icons. It works with the keyboard, follows your theme in light and dark mode, supports separators and badges, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/doctabs-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/examples/with-panel.tsx`

## Always Show Labels

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/examples/always-labels.tsx`

## Clear On Outside Click

With `clearOnOutsideClick`, clicking elsewhere clears the selection, so every tab collapses to an icon.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/examples/clear-outside.tsx`

## Vertical Tabs With Badges

A sidebar of tabs with counts, and a panel beside it. A highlight glides between the tabs, and the active icon lights up. It is its own component, `VerticalTabs`, in `doctabs-vertical.tsx`. Arrow Up and Arrow Down move between tabs.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/doctabs-vertical.tsx`

The usage code for this demo is in `examples/vertical.tsx`:

Code available at: `src/app/docs/doctabs/examples/vertical.tsx`

## Gradient Tabs

A row of tabs where the active tab fills with its own gradient, and a card with a gradient edge and glow shows the content. Set `autoPlay` to move through the tabs on its own. It pauses on hover and focus. It is its own component, `GradientTabs`, in `doctabs-gradient.tsx`. Give each tab Tailwind gradient classes in `gradient`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/doctabs/doctabs-gradient.tsx`

The usage code for this demo is in `examples/gradient.tsx`:

Code available at: `src/app/docs/doctabs/examples/gradient.tsx`

## Accessibility

- It uses the `tablist` and `tab` roles. Arrow keys, Home and End move between tabs.
- Each tab has an `aria-label`, so collapsed icon-only tabs are still named.
- A badge count is read after the tab name. The visible badge is hidden from screen readers.
- Under `prefers-reduced-motion`, the label opens with no animation.

## Props

### DockTabs

| Prop                  | Type                          | Default    | Description                                              |
| --------------------- | ----------------------------- | ---------- | -------------------------------------------------------- |
| `items`               | `DockItem[]`                  | None          | Tabs and separators                                      |
| `value`               | `string \| null`              | None          | Selected tab, for controlled use                         |
| `defaultValue`        | `string \| null`              | first tab  | Initial tab, for uncontrolled use                        |
| `onValueChange`       | `(value: string \| null) => void` | None     | Called when the selection changes                        |
| `labels`              | `'active' \| 'always'`        | `'active'` | Which tabs show their label                              |
| `clearOnOutsideClick` | `boolean`                     | `false`    | Clear the selection on a click outside                   |
| `idPrefix`            | `string`                      | generated  | Prefix for tab and panel ids                             |

### VerticalTabs

| Prop            | Type                       | Description                                                     |
| --------------- | -------------------------- | --------------------------------------------------------------- |
| `tabs`          | `VerticalTab[]`            | Each has `value`, `label`, `icon`, `content`, `badge?`, `disabled?` |
| `value`         | `string`                   | Selected tab, for controlled use                                |
| `defaultValue`  | `string`                   | Initial tab                                                     |
| `onValueChange` | `(value: string) => void`  | Called when the selection changes                               |

### GradientTabs

| Prop            | Type                       | Description                                                                   |
| --------------- | -------------------------- | ----------------------------------------------------------------------------- |
| `tabs`          | `GradientTab[]`            | Each has `value`, `label`, `icon`, `gradient`, `description`, `title?`, `disabled?` |
| `value`         | `string`                   | Selected tab, for controlled use                                              |
| `defaultValue`  | `string`                   | Initial tab                                                                   |
| `onValueChange` | `(value: string) => void`  | Called when the selection changes                                             |
| `autoPlay`      | `number`                   | Milliseconds before it moves to the next tab. Pauses on hover and focus       |

### DockTab

| Prop       | Type        | Description                        |
| ---------- | ----------- | ---------------------------------- |
| `value`    | `string`    | Unique id of the tab               |
| `label`    | `string`    | Text shown when the tab is open    |
| `icon`     | `ReactNode` | Icon, shown always                 |
| `badge`    | `number`    | Count shown on the icon            |
| `disabled` | `boolean`   | Disable the tab                    |

A separator is `{ type: "separator" }`.

---

**Component Path:** `doctabs/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
