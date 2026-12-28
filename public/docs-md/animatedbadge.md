# Shadcn Animated Badge 

A pill badge with a light that travels around its border. Use it to draw attention to announcements, new features or live states, for example above a hero heading. The color follows your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/animatedbadge-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/examples/colors.tsx`

### Sizes

Three sizes: `sm`, `md` (default) and `lg`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/examples/sizes.tsx`

### With Icons

Add an icon before or after the text with `leadingIcon` and `trailingIcon`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/examples/with-icons.tsx`

### Speed

`speed` sets how many seconds the light takes to go once around the border. Lower is faster.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/examples/speed.tsx`

### As a Link

Use `asChild` to put the badge styles on your own element, such as a link to an announcement. It gets a hover state and a keyboard focus ring.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/animatedbadge/examples/as-link.tsx`

## API Reference

### AnimatedBadge

Extends the `span` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `'default' \| 'brand' \| 'success' \| 'warning' \| 'destructive' \| 'info' \| 'neutral' \| string` | `'default'` | Color of the traveling light |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sets the badge size |
| `speed` | `number` | `3` | Seconds for the light to go once around the border, at a steady speed |
| `leadingIcon` | `React.ReactNode` | - | Icon before the text |
| `trailingIcon` | `React.ReactNode` | - | Icon after the text |
| `asChild` | `boolean` | `false` | Apply the badge to your own element, such as a link |
| `className` | `string` | - | Additional CSS classes |

## Notes

- The animation stops for users who prefer reduced motion; the light is hidden and the badge keeps a plain border.
- Icons are sized to 14px automatically unless they set their own `size-*` class.

---

**Component Path:** `animatedbadge/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
