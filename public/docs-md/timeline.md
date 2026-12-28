# Shadcn Timeline 

A vertical timeline for work history, milestones and roadmaps. Items can carry status markers, bullet details and tags, collapse like an accordion, and switch to a center-axis layout on wide screens.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/timeline/timeline-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/timeline/examples/alternate.tsx`

### Roadmap With Status

Set `status` to `completed`, `current` or `upcoming` to change the marker and line. The current marker pulses, and stops when the user prefers reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/timeline/examples/roadmap.tsx`

### Minimal Variant

Use `variant="minimal"` for a borderless feed with small markers. It suits changelogs and activity lists.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/timeline/examples/minimal.tsx`

## API Reference

### Timeline

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TimelineItem[]` | required | Items in chronological order. |
| `variant` | `"card" \| "minimal"` | `"card"` | Soft cards, or a borderless feed with small markers. |
| `layout` | `"left" \| "alternate"` | `"left"` | Axis on the left, or centered from `md` up. |
| `expandable` | `boolean` | `false` | Make items with details or tags collapsible. |
| `expandMode` | `"multi" \| "single"` | `"multi"` | Allow several open items, or one at a time. |
| `defaultExpanded` | `string[] \| "all"` | `"all"` | Ids (or titles) open at first. |
| `className` | `string` | - | Classes for the list. |

### TimelineItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Item heading. |
| `subtitle` | `string` | - | Secondary line, such as a company. |
| `date` | `string` | - | Date or range next to the subtitle. |
| `description` | `string` | - | Short text under the heading. |
| `details` | `string[]` | - | Bullet list in the expandable panel. |
| `tags` | `string[]` | - | Chips shown under the details. |
| `icon` | `ReactNode` | check or dot | Icon inside the marker. |
| `status` | `"completed" \| "current" \| "upcoming"` | - | Marker and line state. |
| `content` | `ReactNode` | - | Custom content at the end of the card. |
| `id` | `string` | `title` | Stable key and expand id. |

## Accessibility

- The timeline is an ordered list, so screen readers announce the order and count.
- Expandable headers are buttons with `aria-expanded` and `aria-controls`; collapsed panels are inert, so their content can't be focused.
- The status is added as hidden text next to the item, not only shown by color.
- The pulse and the expand animation turn off for reduced motion.
- Colors come from theme tokens for light and dark mode.

---

**Component Path:** `timeline/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
