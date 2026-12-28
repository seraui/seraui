# Shadcn Bento Grid 

A tidy grid of cards of different sizes, good for showing the features of a product. `BentoGrid` is the grid, and `BentoCard` is one card with an icon, a title, a description and an optional background. A card can span two columns or two rows, hold your own content such as a chart, and link somewhere, in which case a link shows on hover and on keyboard focus. The grid has one column on phones, two on tablets and up to four on large screens. It follows your theme and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/bento-grid/bento-grid-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/bento-grid/examples/dashboard.tsx`

## Links

Give a card an `href`, and the whole card becomes clickable. On hover, the link text fades in at the bottom of the card. Nothing else moves, and space is reserved for it, so the icon and title never leave the card. The same happens when a keyboard user tabs to it, and on touch screens the link text is always shown.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/bento-grid/examples/link.tsx`

## Accessibility

- With `href`, the link is a real link, and its focus ring goes around the whole card. It is reachable with Tab.
- The link text is visible on hover, on keyboard focus, and always on touch screens, so it is never hidden from anyone.
- The card name is exposed as a level 3 heading, without adding a real `h3` to your page.
- The background layer is hidden from screen readers. Do not put important text in it.
- Under `prefers-reduced-motion`, the link text appears without sliding.

## Props

### BentoGrid

It also accepts every normal `div` prop.

| Prop        | Type            | Default   | Description                                         |
| ----------- | --------------- | --------- | --------------------------------------------------- |
| `columns`   | `2 \| 3 \| 4`   | `3`       | Columns on large screens. Medium screens get 2      |
| `rowHeight` | `string`        | `"22rem"` | Height of one row, as any CSS length                |
| `className` | `string`        | None         | Classes for the grid                                |

### BentoCard

It also accepts every normal `div` prop.

| Prop          | Type                | Default        | Description                                          |
| ------------- | ------------------- | -------------- | ---------------------------------------------------- |
| `name`        | `string`            | None              | Title of the card                                    |
| `description` | `string`            | None              | Text under the title                                 |
| `Icon`        | `React.ElementType` | None              | Icon component                                       |
| `background`  | `ReactNode`         | None              | A layer that fills the card behind the text          |
| `children`    | `ReactNode`         | None              | Your own content, above the text                     |
| `href`        | `string`            | None              | Link for the whole card                              |
| `cta`         | `string`            | `"Learn more"` | Text of the link that shows on hover and focus       |
| `className`   | `string`            | None              | Classes for the card, such as `lg:col-span-2`        |

## Upgrading

The names and the file are the same, so existing imports keep working. Changes you will see:

- `className` is now optional on `BentoCard`, and `description` is optional too.
- The grid takes `columns` and `rowHeight`, so you no longer need to override `auto-rows` with a class.
- The card uses your theme colours instead of fixed white and black. Backgrounds should be transparent layers, such as a soft gradient, so they work in light and dark mode.
- A card with `href` is now one clickable card with a keyboard focus ring. Before, only the small link was clickable.
- On hover, the whole text block used to slide up, which pushed the icon out of the card and looked jumpy. Now only the link fades in, in space that is reserved for it.
- The link text used to be invisible on touch screens and with the keyboard. It is now shown in both.
- The new `children` slot lets you put a chart or a number in a card.
- The demo icons moved into the demo file. The component itself has only the arrow icon.

---

**Component Path:** `bento-grid/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
