# Shadcn Orbiting Skills 

Skills and technologies orbiting a central hub. Rotation is pure CSS, tiles stay upright, and the layout scales with its container. Pass any number of rings, each with its own speed, direction and size.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbiting/orbiting-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbiting/examples/single-ring.tsx`

### Static Tracks, No Pause

Hide the guide circles with `showTracks={false}` and keep the rings turning on hover with `pauseOnHover={false}`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbiting/examples/static.tsx`

## API Reference

### OrbitingSkills

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rings` | `OrbitingRing[]` | required | Rings of skills, inner ring first. |
| `center` | `ReactNode` | - | Content in the center hub. |
| `label` | `string` | `"Orbiting skills"` | Accessible label for the figure. |
| `pauseOnHover` | `boolean` | `true` | Pause rotation on hover and keyboard focus. |
| `showTracks` | `boolean` | `true` | Draw the dashed guide circles. |
| `showLabels` | `boolean` | `true` | Show a label pill on hover or focus. |
| `className` | `string` | - | Classes for the container. Set `max-w-*` to resize it. |

### OrbitingRing

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `skills` | `OrbitingSkill[]` | required | Skills placed evenly around the ring. |
| `size` | `number` | `50`, then `88` | Ring diameter as a percent of the container. |
| `duration` | `number` | `24` (+10 per ring) | Seconds per revolution. Lower is faster. |
| `reverse` | `boolean` | `false` | Orbit counter-clockwise. |
| `startAngle` | `number` | `-90` | First skill's angle in degrees. |

### OrbitingSkill

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name and hover label. |
| `icon` | `ReactNode` | required | Icon shown in the tile. |
| `color` | `string` | theme primary | Icon color and hover glow color. |
| `id` | `string` | `label` | Stable key when labels repeat. |

## Accessibility

- Each skill is a focusable button with an `aria-label`; its label pill appears on focus as well as hover.
- Hover or keyboard focus pauses the rotation so tiles are easy to target.
- Tiles counter-rotate, so icons never turn upside down.
- Rotation stops when the user prefers reduced motion.
- Colors come from theme tokens and work in light and dark mode.

---

**Component Path:** `orbiting/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
