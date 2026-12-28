# Shadcn Verify Badge 

Verification marks for profiles, sellers and partners, in three tiers: `basic`, `gold` and `premium`. Use `VerifyIcon` for the seal next to a name, and `VerifyBadge` for a labeled pill. Both have accessible names and follow your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/verify-badge-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/examples/sizes.tsx`

### Seal Next to a Name

`VerifyIcon` scales with the surrounding text, so it fits any heading size.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/examples/icon-only.tsx`

### Custom Labels and Icon Only

Change the text with `label`, or hide it with `showLabel={false}`. Without a label the seal still has an accessible name.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/examples/labels.tsx`

### Clickable

Pass `onClick` to render the badge as a button, for example to explain what the verification means.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/examples/clickable.tsx`

### Profile Card

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/verify-badge/examples/verify-profile-example.tsx`

## API Reference

### VerifyBadge

Extends the `span` element props (a `button` when `onClick` is set).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'basic' \| 'gold' \| 'premium'` | `'basic'` | Verification tier |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Badge size |
| `label` | `React.ReactNode` | tier name | Text next to the seal |
| `showLabel` | `boolean` | `true` | Show the text or only the seal |
| `onClick` | `(event) => void` | - | Renders the badge as a button |
| `className` | `string` | - | Additional CSS classes |

### VerifyIcon

Extends the `svg` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'basic' \| 'gold' \| 'premium'` | `'basic'` | Verification tier |
| `label` | `string` | tier name | Accessible name; pass `""` when visible text already says it |
| `className` | `string` | - | Size it with `size-*` classes; default follows the text size |

`verifyBadgeVariants` is also exported. `FloatingVerifyBadge` is kept for older code that pins a seal to a corner.

## Accessibility

- The seal has `role="img"` and a name such as "Gold verified", so screen readers announce it.
- Clickable badges are real buttons: they work with the keyboard and show a focus ring.

---

**Component Path:** `verify-badge/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
