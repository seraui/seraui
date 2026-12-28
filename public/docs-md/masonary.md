# Shadcn Masonry Grid 

A grid where items of different heights fit together without gaps, like a photo wall. You give it your items and a function that draws each one, so it works for photos, cards, notes or anything else. It adds each item to the shortest column, so the columns end at about the same height, and the order still reads left to right, row by row. The number of columns follows the width of its container. It also ships a ready-made image tile with a hover overlay and a like button. It has no dependencies. The old version needed `framer-motion` without saying so. This one does not.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/masonary/masonary-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/masonary/examples/cards.tsx`

## Fixed Columns

By default, the number of columns follows the width, from `columnWidth` as the smallest column. Set `columns` for a fixed number, such as 2 on a phone gallery. The tile's like button can be used on its own, or controlled with `liked` and `onLikedChange`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/masonary/examples/fixed.tsx`

## Accessibility

- Each tile is a `figure` with its title, which is also in the page for screen readers. The picture itself has an empty `alt`, because the title says what it is.
- The hover overlay also shows when focus is inside the tile, so keyboard users can reach the like button.
- The like button has `aria-pressed` and a label with the title, such as "Like Beach Sunset".
- Items are placed column by column, so the order in the page is not strictly left to right. Screen readers and Tab move down one column, then the next. Keep the most important items first.
- Under `prefers-reduced-motion`, the image does not zoom and the overlay does not fade.

## Props

### MasonryGrid

It also accepts every normal `div` prop.

| Prop          | Type                                  | Default | Description                                                  |
| ------------- | ------------------------------------- | ------- | ------------------------------------------------------------ |
| `items`       | `T[]`                                 | None       | Your data                                                    |
| `renderItem`  | `(item: T, index: number) => ReactNode` | None     | Draws one item                                               |
| `getKey`      | `(item: T, index: number) => Key`     | index   | A stable key for each item                                   |
| `getRatio`    | `(item: T, index: number) => number`  | `1`     | Height divided by width, used to balance the columns         |
| `columnWidth` | `number`                              | `240`   | Smallest width of a column, in px                            |
| `columns`     | `number`                              | None       | Fixed number of columns. Replaces `columnWidth`              |
| `maxColumns`  | `number`                              | `6`     | Most columns to show                                         |
| `gap`         | `number`                              | `16`    | Space between items, in px                                   |
| `className`   | `string`                              | None       | Classes for the grid                                         |

### MasonryTile

It also accepts every normal `figure` prop.

| Prop            | Type                       | Default | Description                                           |
| --------------- | -------------------------- | ------- | ----------------------------------------------------- |
| `title`         | `string`                   | None       | Shown on hover, and read by screen readers            |
| `image`         | `string`                   | None       | Image address. A gradient made from the title if left out |
| `ratio`         | `number`                   | `1`     | Shape of the gradient tile, height divided by width   |
| `liked`         | `boolean`                  | None       | Like state, for a controlled tile                     |
| `defaultLiked`  | `boolean`                  | `false` | Starting like state                                   |
| `onLikedChange` | `(liked: boolean) => void` | None       | Called when the like button is pressed                |

## Upgrading

The old file exported a page called `Masonary` with 12 fixed photos, and it used `framer-motion` without listing it. It is now `MasonryGrid` and `MasonryTile`, and `MasonryGrid` is the default export of `masonary.tsx`.

- You now pass `items` and `renderItem`, so the grid works with any content, not only photos.
- Columns are filled by height, not by CSS columns. With CSS columns, items ran down the first column and then the next, and the columns ended at different heights.
- `framer-motion` is not needed any more. The lift on hover became a calm image zoom, which also avoids the card moving out from under the pointer.
- The like button works, and it shows when focus is inside the tile.
- A tile whose picture fails to load now shows a gradient, not a broken image.

---

**Component Path:** `masonary/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
