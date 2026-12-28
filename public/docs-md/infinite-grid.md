# Shadcn Infinite Grid 

A grid of images that goes on forever in every direction. Drag it with a mouse or finger, or move it with the arrow keys, and it keeps gliding after you let go. It fills the box you give it, draws only the cards on screen, and does no work while it is still.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/infinite-grid/infinite-grid-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/infinite-grid/examples/selectable.tsx`

## API Reference

### InfiniteGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `InfiniteGridItem[]` | - | The images. Cards repeat them in a fixed pattern |
| `cardWidth` | `number` | `256` | Card width in px |
| `cardHeight` | `number` | `171` | Card height in px |
| `gap` | `number` | `6` | Space between cards in px |
| `momentum` | `boolean` | `true` | Keep gliding after you let go. Off for reduced motion |
| `hint` | `ReactNode` | `'Drag to explore'` | Text shown until the first drag. `null` hides it |
| `onSelect` | `(item: InfiniteGridItem) => void` | - | Called when a card is clicked |
| `label` | `string` | `'Draggable image gallery'` | Accessible name |
| `className` | `string` | - | Classes for the box, for example `h-96` |

### InfiniteGridItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Image URL |
| `title` | `string` | - | Name of the card. Shown as text if the image fails |
| `id` | `string \| number` | - | Optional unique key |

## Accessibility

- The grid is a labeled, focusable region. The four arrow keys move it by one card. With `onSelect`, Enter or Space selects the card at the centre.
- Cards are decorative images with the title as their name. With `onSelect` they are clickable.
- Gliding after a drag and the arrow-key motion are off for people who prefer reduced motion. The grid then moves in steps.
- The hint text is decorative and disappears after the first move.
- On touch screens, dragging the grid does not scroll the page. Leave room above or below it so people can scroll past.

---

**Component Path:** `infinite-grid/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
