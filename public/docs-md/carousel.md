# Shadcn Carousel Components 

Three carousels for images and cards. They follow your theme in light and dark mode, work with the keyboard, touch and mouse, and have no dependencies. Each takes an `items` array, so you only pass your own data.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/carousel/carousel-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/carousel/carousel-view.tsx`

```tsx

const items = [
  { src: "/one.jpg", title: "Crimson Forest" },
  { src: "/two.jpg", title: "Misty Mountains" },
  { src: "/three.jpg", title: "Floating Islands" },
];

export function Gallery() {
  return ;
}
```

## Enhanced Carousel

A strip of cards you can drag with the mouse, swipe with a finger, or move with the arrow buttons and keys. It snaps to each card and the buttons turn off at the ends. Add `href` to a card to make it a link.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/carousel/enhanced-carousel-view.tsx`

```tsx

```

## Image Carousel

A row of images where the selected one opens wide and shows its caption. The others stay as grayscale strips. On small screens it stacks vertically. Use `activate="hover"` to open on hover.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/carousel/imagecarousel-view.tsx`

```tsx

```

## Accessibility

- Basic Carousel and Enhanced Carousel are regions with the `carousel` role description. Slides are named "1 of 9", and only the current slide is exposed to screen readers.
- Auto play never runs under `prefers-reduced-motion`. Otherwise it pauses while the pointer is over the carousel or focus is inside it. Set `autoPlay={0}` if you want no automatic movement.
- Arrow keys work in all three. Dots and arrows have text labels.
- Image Carousel uses buttons with `aria-current` on the open image. Images are named by the button, so they are not read twice.
- Give images useful text with `alt`. The title is the default.

## Props

### Carousel

| Prop            | Type                         | Default        | Description                                  |
| --------------- | ---------------------------- | -------------- | -------------------------------------------- |
| `items`         | `{ src, title, alt? }[]`     | None              | The slides                                   |
| `autoPlay`      | `number`                     | `3000`         | Milliseconds per slide. `0` for none         |
| `initialIndex`  | `number`                     | middle slide   | First slide shown                            |
| `label`         | `string`                     | `'Carousel'`   | Accessible name                              |
| `onIndexChange` | `(index: number) => void`    | None              | Called when the slide changes                |

### CardCarousel

| Prop            | Type                                        | Default    | Description                       |
| --------------- | ------------------------------------------- | ---------- | --------------------------------- |
| `items`         | `{ src, title, description?, href?, alt? }[]` | None        | The cards                         |
| `label`         | `string`                                    | `'Cards'`  | Accessible name                   |
| `cardClassName` | `string`                                    | None          | Classes for each card, such as size |

### ImageCarousel

| Prop            | Type                       | Default       | Description                                |
| --------------- | -------------------------- | ------------- | ------------------------------------------ |
| `items`         | `{ src, title, subtitle, alt? }[]` | None     | The images. `subtitle` is the large line   |
| `initialIndex`  | `number`                   | middle image  | Image open at first                        |
| `activate`      | `'click' \| 'hover'`        | `'click'`     | What opens an image                        |
| `onIndexChange` | `(index: number) => void`  | None             | Called when another image opens            |

---

**Component Path:** `carousel/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
