# Shadcn Card 

A card built from small parts: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` and `CardMedia`. Put together only the parts you need. It has four looks, two sizes, and a clickable mode for cards that are links. It follows your theme in light and dark mode and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/card/card-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/card/examples/variants.tsx`

## Clickable Card With Media

Use `asChild` with `interactive` to make the whole card a link: the card renders your `a` instead of a `div`, and lifts a little on hover, with a focus ring for the keyboard. `CardMedia` puts an image or any other media at the top, edge to edge.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/card/examples/media.tsx`

## Small Cards

`size="sm"` tightens the spacing, which suits dashboards and grids of figures.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/card/examples/stats.tsx`

## Accessibility

- A card is a plain container with no role. Put real headings, links and buttons inside it.
- `CardTitle` is a `div` by default. Use `as="h3"` (or `h1` to `h4`) when the title should be a heading in your page outline.
- With `asChild` and `interactive`, the link is the card, so give it text that makes sense out of context. Do not put other links or buttons inside it.
- Interactive cards show a focus ring for keyboard users. Under `prefers-reduced-motion`, they do not lift on hover.

## Props

### Card

| Prop          | Type                                              | Default     | Description                                                   |
| ------------- | ------------------------------------------------- | ----------- | ------------------------------------------------------------- |
| `variant`     | `"default" \| "outline" \| "muted" \| "elevated"` | `"default"` | Look of the card                                              |
| `size`        | `"default" \| "sm"`                               | `"default"` | Spacing of the card and its parts                             |
| `interactive` | `boolean`                                         | `false`     | Hover lift and focus ring, for cards that are links or buttons |
| `asChild`     | `boolean`                                         | `false`     | Render the single child, such as a link, with the card styles |
| `className`   | `string`                                          | None           | Extra classes, such as a width                                |

### Other parts

| Part              | Description                                                                 |
| ----------------- | --------------------------------------------------------------------------- |
| `CardHeader`      | Title area. Becomes two columns when it holds a `CardAction`                 |
| `CardTitle`       | Heading text. `as` sets the element: `div` (default), `h1`, `h2`, `h3`, `h4` |
| `CardDescription` | Muted text under the title                                                  |
| `CardAction`      | Link or button in the top right corner of the header                        |
| `CardContent`     | Main area of the card                                                       |
| `CardFooter`      | Row at the bottom, for buttons or small print                               |
| `CardMedia`       | Image or other media at the top, edge to edge                               |

`cardVariants` is also exported, so you can give another element the card's look.

## Upgrading

The old Basic Card page was a login form inside a card. It is now the same login form built from the card parts, which is the first example above. The old default export was that login form, and the default export is now `Card`. The card keeps working with the shadcn names, and `@/components/ui/card` now points to this file. The old fixed grays are gone, so the card follows your light and dark theme.

---

**Component Path:** `card/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
