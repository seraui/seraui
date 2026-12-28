# Shadcn Random Text Reveal 

Text that scrambles into random letters and settles back into place, from left to right. Start it on hover, click, when it scrolls into view, or on mount. Letters keep their case and digits stay digits, so the shape of the text holds still. It has no dependencies, never changes the width of your layout, and is read normally by screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/randomtextreveal/random-text-reveal-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/randomtextreveal/examples/click.tsx`

## Menu

A row of links that scramble on hover.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/randomtextreveal/examples/menu.tsx`

## On Scroll And Custom Characters

`trigger="view"` runs once when the text scrolls into view. Use `characters` for your own set, and `scrambledClassName` to color the letters that haven't settled.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/randomtextreveal/examples/on-view.tsx`

## Accessibility

- The real text stays in place for screen readers. The scrambling copy is hidden with `aria-hidden`.
- Hover and click triggers make the text focusable. `hover` also starts on focus, and `click` starts on Enter or Space.
- Under `prefers-reduced-motion`, nothing scrambles.
- Don't hide important information behind a hover effect. Touch screens have no hover, so use `click`, `view` or `mount` there.

## Props

| Prop                 | Type                                       | Default                  | Description                                              |
| -------------------- | ------------------------------------------ | ------------------------ | -------------------------------------------------------- |
| `text`               | `string`                                   | None                        | The text to reveal                                       |
| `trigger`            | `'hover' \| 'click' \| 'view' \| 'mount'`   | `'hover'`                | What starts the reveal                                   |
| `duration`           | `number`                                   | `800`                    | Total milliseconds for the reveal                        |
| `interval`           | `number`                                   | `40`                     | Milliseconds between scramble updates                    |
| `characters`         | `string`                                   | same kind as each letter | Custom scramble characters                               |
| `scrambledClassName` | `string`                                   | `'text-primary'`         | Classes for letters that haven't settled                 |
| `onComplete`         | `() => void`                               | None                        | Called when the reveal finishes                          |
| `as`                 | `'span' \| 'p' \| 'div' \| 'h1' \| 'h2' \| 'h3'` | `'span'`        | Element to render                                        |

---

**Component Path:** `randomtextreveal/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
