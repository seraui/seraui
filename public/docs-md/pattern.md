# Shadcn Pattern Collection 

A gallery of over 100 CSS background patterns: gradients, grids, dots, shapes and effects. Search or filter by category, open any pattern in a large preview, and copy its code to paste behind your own content. It is one React component, ``, plus `PatternPreview` to use a pattern in your own page. Favourites are kept in the browser, the whole gallery works with a keyboard, and it has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pattern/pattern-view.tsx`

Press a pattern to see it large. In the preview, the arrow keys go to the next or previous pattern, and "Show code" displays the code.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pattern/examples/compact.tsx`

## As a Background

`PatternPreview` fills its box with a pattern, and shows your content on top.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pattern/examples/background.tsx`

## Accessibility

- Every card has its own buttons for Preview, Favorite and Copy. They are always visible, so they work with touch and keyboard, not only on hover.
- Category buttons and the heart use `aria-pressed`. The number of patterns is announced as a status when you search or filter.
- The large preview is a native `dialog`: focus stays inside, Escape closes it, and focus returns to the card you opened. Left and right arrows change pattern.
- The copy button says "Copied" and has the same text for screen readers. Motion is switched off when the user prefers reduced motion.

## Props

### PatternGallery

| Prop | Type | Default | Description |
|---|---|---|---|
| patterns | PatternItem[] | None | The patterns to show. |
| columns | 2, 3 or 4 | 4 | Most columns, by the width of the gallery. |
| searchable | boolean | true | Show the search field. |
| categories | boolean | true | Show the category buttons. |
| favorites | boolean | true | Show the heart and the Favorites tab. |
| pageSize | number | 24 | How many show first, and how many each "Show more" adds. |
| storageKey | string | "sera-pattern-favorites" | Where favourites are kept in localStorage. |

### PatternPreview

| Prop | Type | Default | Description |
|---|---|---|---|
| pattern | object with a style (CSSProperties) | None | The pattern to draw. |
| className | string | None | Size and shape of the box. |

### PatternDialog

| Prop | Type | Default | Description |
|---|---|---|---|
| pattern | PatternItem or null | None | The pattern to show. null closes it. |
| onClose | () => void | None | Called when the dialog closes. |
| onPrevious / onNext | () => void | None | Show the arrow buttons. |
| onCopy | () => void | None | Called by the Copy code button. |
| copied | boolean | false | Shows the Copied text. |
| position | string | None | Text such as "3 of 40". |

## Upgrading

- The component is now `PatternGallery` (before: `PatternCraftInterface`) and takes the `patterns` as a prop.
- Preview, Favorite and Copy are always visible. Before, they only showed on hover.
- Favourites are kept between visits. The preview is a dialog with arrow keys and a code view.
- The icon package `lucide-react` is no longer needed.

---

**Component Path:** `pattern/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
