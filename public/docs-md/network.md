# Shadcn Network Visualization 

A hub with concentric rings of people, services or teams. Every node joins the ring inside it, a highlighted connection steps through the network, and hovering or focusing a node shows its label and link. The layout scales with its own width, so it behaves the same in a narrow preview, a sidebar or a full page.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/network/network-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/network/examples/initials.tsx`

### Selectable Nodes

Turn off `autoPlay` and pass `onSelect` to use the network as a picker. Hovering or focusing a node highlights its connection, and nodes are real buttons.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/network/examples/selectable.tsx`

## API Reference

### Network

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `center` | `NetworkNode` | - | The hub in the middle |
| `rings` | `NetworkNode[][]` | - | Rings of nodes, innermost first |
| `links` | `boolean` | `true` | Draw faint lines from every node to the node it connects to |
| `autoPlay` | `boolean \| number` | `true` | Step a highlighted connection through the network (`true` = 2400ms, or pass milliseconds) |
| `radii` | `number[]` | spread evenly | Radius of each ring as a percentage of the box width |
| `onSelect` | `(node: NetworkNode) => void` | - | Called when a node or the hub is clicked |
| `label` | `string` | `'Network of connected people'` | Accessible name for the whole network |
| `className` | `string` | - | Additional CSS classes, for example `max-w-[460px]` |

### NetworkNode

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | - | Label text and accessible name |
| `image` | `string` | - | Photo URL. Initials show when it is missing or fails to load |
| `role` | `string` | - | Second line in the label |
| `href` | `string` | - | Renders the node as a link |
| `id` | `string` | `name` | Optional unique key |

## Accessibility

- The network is a labeled `figure`, and every node is a `button` (or `a` with `href`) with an accessible name that includes its role.
- Labels and the highlighted connection also appear on keyboard focus, not only on hover.
- Auto-play pauses while a node is hovered or focused, and it stops for people who prefer reduced motion.
- Decorative photos and lines are hidden from screen readers.

---

**Component Path:** `network/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
