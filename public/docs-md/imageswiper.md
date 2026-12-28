# Shadcn Image Swiper 

A stack of image cards you can swipe away with a mouse, finger, arrow keys or the buttons. The size follows the width you give it, and the stack works with any number of images.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/imageswiper/imageswiper-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/imageswiper/examples/wide-autoplay.tsx`

## API Reference

### ImageSwiper

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ImageSwiperItem[]` | - | The images |
| `aspectRatio` | `string` | `'3 / 4'` | Width / height of every card |
| `visible` | `number` | `4` | How many cards show in the stack |
| `controls` | `boolean` | `true` | Previous and next buttons with a counter |
| `autoPlay` | `boolean \| number` | `false` | Advance on its own (`true` = 4000ms, or pass milliseconds) |
| `defaultIndex` | `number` | `0` | Card that starts on top |
| `onChange` | `(index: number, item: ImageSwiperItem) => void` | - | Called when the top card changes |
| `label` | `string` | `'Image swiper'` | Accessible name |
| `className` | `string` | - | Classes for the root, for example `w-80` |

### ImageSwiperItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Image URL |
| `title` | `string` | - | Caption and default alt text |
| `description` | `string` | - | Second caption line |
| `alt` | `string` | `title` | Alt text |
| `id` | `string \| number` | index | Optional unique key |

## Accessibility

- The swiper is a labeled `carousel` group you can focus. Left and right arrow keys move through the images.
- Only the top card is exposed to screen readers, and the counter is announced when it changes (not during autoplay).
- Previous and next are real buttons with names.
- Autoplay stops on hover and focus, and it is off for people who prefer reduced motion.
- A broken image shows its title in the card instead of a broken icon.

---

**Component Path:** `imageswiper/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
