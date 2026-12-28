# Shadcn Announcement Banner 

Tell visitors about launches, offers and status updates. Use `Announcement` for a pill, for example above a hero heading, and `AnnouncementBanner` for a full-width bar at the top of the page. Both use your theme colors in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/announcement/announcement-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/announcement/examples/variants.tsx`

### With Tag

`tag` adds a short label at the start, such as "New" or a version number.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/announcement/examples/with-tag.tsx`

### Link, Button and Static

With `href` the announcement is a link, with `onClick` a button, and otherwise plain text. The arrow shows only when it can be clicked; set `showArrow` to change that.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/announcement/examples/states.tsx`

### Banner

`AnnouncementBanner` spans the full width. Add an `action` link and an `icon`, and turn off the close button with `dismissible={false}`. With `storageKey`, a closed banner stays closed on the next visit.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/announcement/examples/banner.tsx`

## API Reference

### Announcement

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info' \| 'gradient'` | `'default'` | Color style |
| `tag` | `React.ReactNode` | - | Short label at the start |
| `href` | `string` | - | Renders a link |
| `target` | `string` | - | Link target, e.g. `'_blank'` |
| `onClick` | `(event) => void` | - | Renders a button |
| `showArrow` | `boolean` | `true` when clickable | Show the arrow |
| `disabled` | `boolean` | `false` | Faded and not clickable |
| `className` | `string` | - | Additional CSS classes |

### AnnouncementBanner

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'primary' \| 'gradient' \| 'success' \| 'warning' \| 'destructive'` | `'default'` | Color style |
| `action` | `{ label: ReactNode; href: string; target?: string }` | - | Link after the text |
| `icon` | `React.ReactNode` | - | Icon before the text |
| `dismissible` | `boolean` | `true` | Show the close button |
| `onDismiss` | `() => void` | - | Called when the banner is closed |
| `storageKey` | `string` | - | Remember the close in `localStorage` |
| `className` | `string` | - | Additional CSS classes |

## Accessibility

- Clickable announcements are real links or buttons, so they work with the keyboard and show a focus ring.
- The banner is a labeled region ("Announcement"), and its close button is named "Dismiss announcement".

---

**Component Path:** `announcement/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
