# Shadcn Dock 

A row of icons that grows toward the pointer, like the macOS dock. Each item is a link or a button with a name that shows as a tooltip, and the current item can have a small dot. There are five looks, and the growth also follows the keyboard focus. It needs no animation library: the size is set straight from the pointer position, so the page does not render again on every mouse move.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dock/dock-view.tsx`

Move the pointer along the dock, or press Tab to go from item to item.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dock/examples/variants.tsx`

## Colourful

In the `colorful` look each item takes gradient classes through `tone`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dock/examples/colorful.tsx`

## Buttons and Open Apps

Items without `href` are buttons. Use `active` for the dot that shows an open app, and `disabled` for an action that cannot run now.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dock/examples/launcher.tsx`

## Accessibility

- The dock is a `nav` with the label you give it, and the items are normal links or buttons, so Tab, Enter and Space work.
- Every item has a name (`label`) for screen readers. The tooltip is the same text, and it also shows on keyboard focus.
- The current item has `aria-current`, not only the dot.
- The growth does not run on touch screens or when the user prefers reduced motion. It also follows keyboard focus, so you can see where you are.

## Props

### Dock

| Prop | Type | Default | Description |
|---|---|---|---|
| variant | "glass", "solid", "minimal", "floating" or "colorful" | "glass" | The look of the dock. |
| size | number | 48 | Width and height of an item at rest, in pixels. |
| magnification | number | 1.6 | How much the item under the pointer grows. 1 means no growth. |
| distance | number | 130 | How far from the pointer the growth reaches, in pixels. |
| gap | number | 8 | Space between items, in pixels. |
| aria-label | string | "Dock" | What the dock is for, read by screen readers. |

### DockItem

| Prop | Type | Default | Description |
|---|---|---|---|
| label | string | None | The name of the item: accessible name and tooltip. |
| href | string | None | Makes the item a link. Without it, it is a button. |
| active | boolean | false | Shows the dot and sets aria-current. |
| tone | string | None | Gradient classes for the colorful look, such as from-sky-400 to-blue-600. |
| disabled | boolean | false | Disables a button item. |
| onClick | (event) => void | None | Called when the item is pressed. |

### DockSeparator

A thin line between two groups of items. It has no props except `className`.

## Upgrading

- `framer-motion` is no longer needed. Before, the registry file did not list it, so a CLI install could fail to build.
- `DockIcon` is now `DockItem` and needs a `label`. The old items had no name, so screen readers could not tell them apart.
- Items are real links or buttons. The old `href="#"` plus `preventDefault` trick is gone.
- The growth now uses the position inside the dock. Before, it used the page position, which was wrong in a scrolled page or a moved box.
- The five separate files (simple, colourful, minimal, floating and the base dock) are now one `variant` prop. Icons are not included, so use your own.
- New: tooltips, the active dot, `DockSeparator`, growth on keyboard focus, and no growth for reduced motion.

---

**Component Path:** `dock/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
