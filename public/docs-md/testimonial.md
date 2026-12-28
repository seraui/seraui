# Shadcn Testimonial Section 

A testimonial section built from small parts: a header, cards with a quote, star rating and author, and three ways to show many reviews: a grid, a masonry wall, a one-at-a-time carousel and a sliding marquee. The layout follows the width of the section, not the screen, so it also fits a narrow column. Photos fall back to coloured initials when they are missing or fail to load. It follows your theme, works with the keyboard, has no dependencies, and the movement stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/testimonial/testimonial-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/testimonial/examples/masonry.tsx`

## Carousel

`TestimonialCarousel` shows one slide at a time. Scroll or swipe, press the buttons or dots, or use the left and right arrow keys when the slides are focused. Set `autoPlay` in milliseconds to move on its own. It stops while the mouse or focus is inside, and does not run under reduced motion. Use `large` on `TestimonialQuote` for a big quote.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/testimonial/examples/carousel.tsx`

## Marquee

`TestimonialMarquee` slides a row of cards forever. Give each card a fixed width, such as `w-72`. Use `direction` to reverse a row, `speed` in pixels per second, and put two rows on top of each other for a wall. It stops when the mouse or focus is on it. The repeated copy is hidden from screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/testimonial/examples/marquee.tsx`

## Accessibility

- A card is a `figure` with a `blockquote` and a `figcaption`, so the quote and its author are linked.
- The star rating is one image with a label such as "4.5 out of 5 stars", not five separate stars.
- Photos are decoration. The name is always written as text next to them.
- The carousel is a `region` with a name, each slide is labelled "1 of 3", the track can be focused and moved with the arrow keys, and every button has a label. The slide changes are announced politely, except while it plays by itself.
- Automatic movement stops on hover and focus. Under `prefers-reduced-motion` it does not start, and the marquee does not move but can be scrolled by hand.
- Buttons have a visible focus ring.

## Props

### Parts

| Part                  | Props                                                           | What it does                                                   |
| --------------------- | --------------------------------------------------------------- | -------------------------------------------------------------- |
| `Testimonial`         | `section` props                                                 | The section. It measures its own width                         |
| `TestimonialHeader`   | `title`, `description`, `as`: `h1`, `h2`, `h3` or `div`     | Heading and text. Children go below                            |
| `TestimonialGrid`     | `variant`: `grid` or `masonry`, `columns`: `2` or `3`       | Lays out the cards by the width of the section                 |
| `TestimonialCard`     | `tone`: `default` or `inverted`                                 | One review. Inverted swaps the colours                         |
| `TestimonialRating`   | `value` (0 to 5, decimals allowed), `max`                       | Stars with a text label                                        |
| `TestimonialQuote`    | `large`                                                         | The quote text                                                 |
| `TestimonialAuthor`   | `name`, `role`, `src`, `size`: `sm`, `md` or `lg`           | Avatar, name and role                                          |
| `TestimonialAvatar`   | `name`, `src`, `size`                                           | A round photo, or initials when there is no photo              |
| `TestimonialCarousel` | `label`, `autoPlay`                                             | One slide at a time with buttons, dots and keys                |
| `TestimonialMarquee`  | `speed`, `direction`: `left` or `right`, `pauseOnHover`, `label` | A row that slides by itself                                    |

`gridVariants` is also exported.

## Upgrading

The file is now `testimonial.tsx` and holds one reusable `Testimonial` made of parts. Before, the page had two separate files with fixed people and text to copy.

- Removed: the fixed reviews inside the files, the `h1` in the component, and the plain `img` tags without a fallback. You write the reviews as cards.
- New: ratings, a masonry wall, a carousel, a marquee, an inverted card, and initials when a photo fails.
- Layout follows the width of the section, and colours come from your theme, so dark mode works without extra classes.
- The registry name `testimonial` is unchanged, so `add testimonial.json` still works, but the installed file is different. The old `testimonial2` file is merged into this one.

---

**Component Path:** `testimonial/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
