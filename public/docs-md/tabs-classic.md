# Shadcn Tabs View: Classic 

Tabs shown as big cards, each with an icon and its own gradient color. The selected card fills with its color and points at the content card below, which picks up the same color on its top bar and button. Cards lift, shine and tilt their icon on hover, and the content rises in with its top bar sweeping across. The cards wrap onto more rows on small screens. It follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-classic/tabs-view-classic.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-classic/examples/custom.tsx`

## Controlled

Use `value` and `onValueChange` to control the selected tab. Here the buttons move to the next tab.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/tabs-classic/examples/controlled.tsx`

## Accessibility

- It uses the `tablist`, `tab` and `tabpanel` roles, linked with `aria-controls` and `aria-labelledby`.
- Arrow keys, Home and End move between tabs. Only the selected tab is in the Tab order.
- Icons are decoration. The tab name is its label.
- Under `prefers-reduced-motion`, the cards and content change without animation.
- Keep enough contrast between white text and your gradient colors.

## Props

### ClassicTabs

| Prop            | Type                              | Default    | Description                                      |
| --------------- | --------------------------------- | ---------- | ------------------------------------------------ |
| `items`         | `ClassicTabItem[]`                | None          | The tabs                                         |
| `value`         | `string \| number`                | None          | Selected tab id, for controlled use              |
| `defaultValue`  | `string \| number`                | first tab  | First selected tab id                            |
| `onValueChange` | `(id: string \| number) => void`  | None          | Called when the selection changes                |
| `minCardWidth`  | `number`                          | `7`        | Smallest card width in rem before the row wraps  |

### ClassicTabItem

| Prop         | Type                | Description                                                   |
| ------------ | ------------------- | ------------------------------------------------------------- |
| `id`         | `string \| number`  | Unique id                                                     |
| `name`       | `string`            | Label of the tab                                              |
| `icon`       | `ReactNode`         | Emoji or icon on the card                                     |
| `description` | `string`           | Small line under the name on the card                         |
| `color`      | `string`            | Tailwind gradient classes, such as `from-pink-500 to-rose-500` |
| `content`    | `ReactNode`         | Content of the panel                                          |
| `cta`        | `string \| false`   | Button text. Default is "Explore" plus the tab name. `false` hides it    |
| `href`       | `string`            | Makes the button a link                                       |
| `onCtaClick` | `() => void`        | Called when the button is clicked                             |
| `disabled`   | `boolean`           | Disable the tab                                               |

---

**Component Path:** `tabs-classic/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
