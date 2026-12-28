# Shadcn Tabs View: Fancy 

Tabs down the side, with a gradient highlight and soft glow that glide between them. The content slides in from the direction you moved. On small screens the tabs sit in a row above the content. It follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-fancy/tabs-view-fancy.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-fancy/examples/gradient.tsx`

## Descriptions And Badges

Each tab can have a `description` line and a `badge` count. Here `orientation="vertical"` keeps the tabs on the side at every width. A disabled tab is skipped by the keys.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-fancy/examples/details.tsx`

## Horizontal

`orientation="horizontal"` always puts the tabs in a row above the content. `glow={false}` turns off the soft glow behind the selected tab.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-fancy/examples/horizontal.tsx`

## Controlled

Use `value` and `onValueChange` to control the selected tab from your own state.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-fancy/examples/controlled.tsx`

## Accessibility

- On a touch screen, swiping the content left or right changes tab. Turn it off with `swipe={false}`.
- It uses the `tablist`, `tab` and `tabpanel` roles, linked with `aria-controls` and `aria-labelledby`.
- Arrow keys, Home and End move between tabs. Up and Down work in the side layout, Left and Right in the row layout, and both work in either.
- The loading spinner is announced as "Loading".
- Under `prefers-reduced-motion`, the highlight, fade and spinner don't animate.
- Emoji icons are decorative. The tab name is its label.

## Props

### FancyTabs

| Prop            | Type                                | Default                          | Description                                         |
| --------------- | ----------------------------------- | -------------------------------- | --------------------------------------------------- |
| `items`         | `FancyTabItem[]`                    | None                                | The tabs                                            |
| `value`         | `string \| number`                  | None                                | Selected tab id, for controlled use                 |
| `defaultValue`  | `string \| number`                  | first tab                        | First selected tab id                               |
| `onValueChange` | `(id: string \| number) => void`    | None                                | Called when the selection changes                   |
| `orientation`   | `'auto' \\| 'vertical' \\| 'horizontal'` | `'auto'`                | Side layout, row layout, or by screen width         |
| `glow`          | `boolean`                           | `true`                           | Soft glow behind the selected tab                   |
| `swipe`         | `boolean`                           | `true`                           | Swipe the content to change tab on touch            |
| `gradient`      | `string`                            | `'from-indigo-600 to-purple-600'` | Tailwind gradient classes for the selected tab      |
| `loadingDelay`  | `number`                            | `0`                              | Milliseconds of spinner after each change           |
| `contentHeight` | `number`                            | fits content                     | Fixed height of the content area, in pixels         |

### FancyTabItem

| Prop       | Type              | Description                         |
| ---------- | ----------------- | ----------------------------------- |
| `id`       | `string \| number` | Unique id                           |
| `name`     | `string`          | Label of the tab                    |
| `icon`     | `ReactNode`       | Emoji or icon before the name       |
| `description` | `string`       | Small line under the name, side layout only |
| `badge`    | `number`          | Count shown at the end of the tab   |
| `content`  | `ReactNode`       | Content of the panel                |
| `disabled` | `boolean`         | Disable the tab                     |

---

**Component Path:** `tabs-fancy/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
