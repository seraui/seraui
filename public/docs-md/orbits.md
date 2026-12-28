# Shadcn Orbiting Circles 

An orbiting circles showcase for integrations, tech stacks, and ecosystems. Build multi-ring CSS orbits with counter-rotating icons, or switch to connected hub modes (`spokes`, `web`, or `mesh`) with theme-aware tokens and reduced-motion support.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbits/orbits-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbits/examples/spokes.tsx`

### Spider Web

Combine `connections="web"` with `motion="orbit"` for a slowly rotating web of spokes and perimeter links.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbits/examples/spider.tsx`

### Auto-Cycling Mesh

Use `connections="mesh"` with `autoCycle` to step the spotlight across every node and its connections, pausing automatically while hovered or focused.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbits/examples/mesh.tsx`

### Interactive Nodes

Attach `onClick` or `href` to items to turn orbiting tiles into real buttons or links, with `reverse`, custom `duration`, and a `dashed` track.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/orbits/examples/interactive.tsx`

## API Reference

### Orbit

Root container (`figure`) that renders the center hub, ambient glow, and either `OrbitRing` children or a single shorthand ring via `items`. Also accepts all `OrbitRing` props when `items` is passed directly.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `center` | `React.ReactNode` | - | Content rendered in the center hub |
| `centerLabel` | `string` | - | Accessible name when `center` is an icon or logo |
| `centerSize` | `'sm' \| 'default' \| 'lg'` | `'default'` | Size of the center hub tile |
| `centerGlow` | `boolean` | `true` | Subtle breathing glow around the center hub |
| `size` | `number \| string` | `400` | Maximum square width of the orbit |
| `label` | `string` | `'Orbiting circles'` | Accessible label for the `figure` |
| `pauseOnHover` | `boolean` | `true` | Pause orbit motion on hover or keyboard focus |
| `items` | `OrbitItem[]` | - | Shorthand items when `children` are omitted |
| `children` | `React.ReactNode` | - | One or more `OrbitRing` components |
| `className` | `string` | - | Additional CSS classes |

### OrbitRing

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OrbitItem[]` | - | Nodes spaced evenly around the ring |
| `radius` | `number` | `148` | Radius in the normalized 400x400 coordinate space |
| `duration` | `number` | `24` | Seconds per full revolution; lower is faster |
| `reverse` | `boolean` | `false` | Orbit counter-clockwise |
| `startAngle` | `number` | `-90` | Starting angle in degrees (`-90` is top) |
| `motion` | `'orbit' \| 'float' \| 'none'` | `'orbit'` | Ring animation style |
| `track` | `'solid' \| 'dashed' \| 'none'` | `'solid'` | Guide circle (`'none'` when `connections` is set) |
| `connections` | `'none' \| 'spokes' \| 'web' \| 'mesh'` | `'none'` | Connecting lines between hub and nodes |
| `nodeSize` | `'sm' \| 'default' \| 'lg'` | `'default'` | Size of each orbiting tile |
| `showLabels` | `boolean` | `true` | Show node label pill on hover or focus |
| `autoCycle` | `boolean \| number` | `false` | Step active highlight (`true` = 2500ms, or ms) |
| `pauseOnHover` | `boolean` | `true` | Override `Orbit` hover/focus pause behavior |
| `className` | `string` | - | Additional CSS classes |

### OrbitItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Accessible name and hover/focus tooltip text |
| `icon` | `React.ReactNode` | - | Icon or logo inside the tile |
| `id` | `string` | - | Optional unique key |
| `href` | `string` | - | Optional URL (renders as an `a` element) |
| `onClick` | `() => void` | - | Optional click handler (renders as a `button`) |

## Accessibility

- The showcase renders inside a labeled `figure` with a semantic `list` of nodes, and each tile carries an `aria-label`.
- Items with `href` render as links, items with `onClick` render as real `button` elements, and static items stay keyboard-focusable so tooltips and highlights can be inspected via Tab.
- Orbiting rings pause automatically on hover or when any node inside receives keyboard focus.
- All orbit, float, pulse, and auto-cycling animations respect `prefers-reduced-motion: reduce`.

---

**Component Path:** `orbits/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
