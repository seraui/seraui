# Shadcn Modal Dialog 

A dialog that opens above the page. It traps focus, closes with Esc or a click outside, locks page scroll, and gives focus back to the button that opened it. It uses plain React and CSS, so it needs no extra package.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/basic-modal.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/animation-modal.tsx`

### Sizes

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/size-variants.tsx`

### Position

`position` puts the panel in the middle (`center`), near the top (`top`) or at the bottom (`bottom`). At the bottom it works like a sheet on phones. Pair it with `animation="slide-up"`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/position-modal.tsx`

### Looks

`variant` is `default`, `centered` or `glass`. `centered` stacks and centers the header and buttons, and `glass` is a frosted panel.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/variant-modal.tsx`

### Icons

With `variant="centered"`, pass an `icon` and a `tone` (`neutral`, `success`, `info`, `warning` or `danger`) to get a status message.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/icon-modal.tsx`

### Form

A form inside a modal. Focus starts on the first field.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/form-modal.tsx`

### Confirmation

Mark the safe button with `data-autofocus` so focus starts there instead of on the destructive one.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/confirmation-modal.tsx`

### Success Without A Header

With no `title`, pass `label` so the dialog still has a name.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/modal/examples/success-modal.tsx`

## API Reference

### Modal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Whether the modal is open. `isOpen` is the older name |
| `onOpenChange` | `(open: boolean) => void` | - | Called with `false` when the modal asks to close |
| `onClose` | `() => void` | - | Called when the modal asks to close |
| `title` | `ReactNode` | - | Heading in the header. Also the dialog's name |
| `description` | `ReactNode` | - | Text under the title. Read out with the dialog |
| `footer` | `ReactNode` | - | Buttons in a bar below the content |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Maximum width. `full` fills the screen |
| `animation` | `'scale' \| 'slide' \| 'slide-up' \| 'fade' \| 'bounce' \| 'flip'` | `'scale'` | Entrance style |
| `position` | `'center' \| 'top' \| 'bottom'` | `'center'` | Where the panel sits. `bottom` is a sheet on phones |
| `variant` | `'default' \| 'centered' \| 'glass'` | `'default'` | The look of the panel |
| `icon` | `ReactNode` | - | Icon in a colored circle, above the title when `centered` |
| `tone` | `'neutral' \| 'success' \| 'info' \| 'warning' \| 'danger'` | `'neutral'` | Color of the icon circle |
| `dismissible` | `boolean` | `true` | Close with Esc and a click outside |
| `hideClose` | `boolean` | `false` | Hide the X button |
| `label` | `string` | - | Accessible name when there is no `title` |
| `bodyClassName` | `string` | - | Classes for the content area, such as `p-8` |
| `className` | `string` | - | Classes for the panel |

## Accessibility

- The panel is a `dialog` with `aria-modal`, named by its title (or `label`) and described by its description.
- Focus moves into the modal when it opens, stays inside while Tab cycles, and returns to the trigger when it closes. Add `data-autofocus` to choose the first focused element.
- Esc and a click outside close it, unless `dismissible` is `false`. Keep a visible way to close it in that case.
- The page behind does not scroll, and the scrollbar gap is kept so the layout does not jump.
- Animations stop for people who prefer reduced motion.

---

**Component Path:** `modal/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
