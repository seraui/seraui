# Shadcn Retro Card 

A card with a thick bright frame, bold black borders and a hard offset shadow, around a plain panel for your content. It comes with parts you can combine: a header with a title and a description, a content area and a footer. There are six accent colours, and you can use any colour of your own. A card can be interactive, so it lifts on hover and shows a focus ring, and it can be a link with `asChild`. The borders and the shadow are black in light mode and white in dark mode. It has no dependencies, and the hover movement stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-card/retro-card-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-card/examples/accents.tsx`

## Forms

The card works well as the frame of a form. Use real labels and inputs, as in this example.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-card/examples/form.tsx`

## Clickable Cards

With `interactive`, the card lifts a little on hover, sinks when pressed, and shows a focus ring. Add `asChild` and give it a link as the single child, and the whole card is that link.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-card/examples/link.tsx`

## Accessibility

- The card is a plain `div` and adds no roles. Use `as` on the title, such as ``, when the card should be a heading in your page's outline.
- With `asChild`, the card is a real link, with Tab, Enter and a visible focus ring.
- The hover area is larger than the card, so the card never moves out from under the pointer while it lifts.
- Under `prefers-reduced-motion`, the card does not move.
- The text inside the panel is black on white, or white on dark gray, which is high contrast. Check your own text if you put it on the frame colour.

## Props

### RetroCard

It also accepts every normal `div` prop.

| Prop          | Type                                                              | Default   | Description                                          |
| ------------- | ----------------------------------------------------------------- | --------- | ---------------------------------------------------- |
| `accent`      | `"green" \| "pink" \| "yellow" \| "blue" \| "purple" \| "orange" \| string` | `"green"` | A preset, or any CSS colour, for the frame |
| `interactive` | `boolean`                                                         | `false`   | Lift on hover, sink when pressed, show a focus ring  |
| `asChild`     | `boolean`                                                         | `false`   | Render the single child, such as a link, as the card |
| `className`   | `string`                                                          | None         | Classes for the card, such as its width              |

### Parts

`RetroCardHeader`, `RetroCardTitle`, `RetroCardDescription`, `RetroCardContent` and `RetroCardFooter` take normal HTML props and `className`. `RetroCardTitle` also takes `as`, one of `"div"` (default), `"h2"`, `"h3"` or `"h4"`. `retroAccents` is also exported, with the colour of each preset.

## Upgrading

`RetroCard` is still the default export, and still wraps any children. It is now also a named export, together with the parts.

- The card no longer lifts on hover by default. Add `interactive` where you want it, because a card that moves but does nothing is confusing. The hover also uses a smaller 6px shadow, and it stays under the pointer.
- The frame colour is now the `accent` prop. Before, it was fixed green, and you had to override it with a class.
- The padding inside the panel moved to the new parts. Before, the card added `p-4` around your content. Now, use `RetroCardContent`, or add your own padding.
- The borders and shadow now follow one variable (black in light mode, white in dark mode), so you can change them in one place. The panel stays white or dark gray.
- The page used to ship five long example files. They are replaced by a small demo and three examples.
- The old docs imported from `@seraui/retro-card`. Use your own path, as in the usage above.

---

**Component Path:** `retro-card/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
