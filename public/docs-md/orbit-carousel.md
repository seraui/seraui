# Shadcn Orbiting Carousel 

A carousel that places items on a circle around a detail card. Click an item, use the arrows or let it autoplay, and the ring rotates so the chosen item lands at the top. Motion is CSS-only and the size follows its container.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbit-carousel/orbit-carousel-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbit-carousel/examples/autoplay-photos.tsx`

### Icons Instead Of Photos

Pass an `icon` on each item for features, skills or products.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbit-carousel/examples/autoplay-icons.tsx`

### Custom Card

Use `renderCard` to replace the center card. It receives the active `item`, its `index`, and `next` / `prev`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbit-carousel/examples/custom-card.tsx`

## API Reference

### OrbitCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OrbitCarouselItem[]` | required | Items placed evenly around the ring. |
| `defaultIndex` | `number` | `0` | Initially active item. |
| `index` | `number` | - | Controlled active item. |
| `onIndexChange` | `(index: number) => void` | - | Called when the active item changes. |
| `autoplay` | `boolean \| number` | `false` | Rotate automatically. `true` is 4000ms. |
| `renderCard` | `(ctx) => ReactNode` | - | Replace the center card. |
| `showControls` | `boolean` | `true` | Prev/next buttons in the default card. |
| `label` | `string` | `"Orbit carousel"` | Accessible label. |
| `className` | `string` | - | Container classes. Set `max-w-*` to resize. |

### OrbitCarouselItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Main text and accessible name. |
| `subtitle` | `string` | - | Secondary line, such as a role. |
| `description` | `string` | - | Longer text shown in the card. |
| `meta` | `string` | - | Small extra line, such as an email. |
| `image` | `string` | - | Avatar image URL. |
| `icon` | `ReactNode` | - | Icon shown instead of image or initials. |
| `id` | `string` | `title` | Stable key when titles repeat. |

## Accessibility

- The carousel is a labeled group; each orbit item is a button with `aria-current` on the active one.
- Left and right arrow keys move between items while focus is inside.
- The card is a polite live region, silenced while autoplay runs.
- Autoplay pauses on hover and focus and is off for reduced motion, where the ring also stops animating.
- Colors come from theme tokens for light and dark mode.

---

**Component Path:** `orbit-carousel/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
