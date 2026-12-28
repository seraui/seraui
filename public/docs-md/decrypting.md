# Shadcn Decrypting Text 

Text that starts as random characters and resolves into the real message, one character at a time. It has no dependencies, follows your theme, keeps the final text readable for screen readers, and holds still for people who prefer reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/decrypting/decrypting-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/decrypting/examples/hover.tsx`

## Reveal Order

`order` sets which characters resolve first: `start` (default), `end`, `center` or `random`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/decrypting/examples/random.tsx`

## Custom Characters

Pass your own pool with `characters`, and color the scrambled letters with `scrambledClassName`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/decrypting/examples/custom-characters.tsx`

## Accessibility

- Screen readers read the final text from the start. The scrambling characters are hidden with `aria-hidden`.
- With `prefers-reduced-motion`, the final text is shown at once.
- Space for the final text is reserved before the animation starts, so the layout never jumps.

## Props

| Prop                 | Type                                         | Default                 | Description                                         |
| -------------------- | -------------------------------------------- | ----------------------- | --------------------------------------------------- |
| `text`               | `string`                                     | None                       | The final text                                      |
| `speed`              | `number`                                     | `60`                    | Milliseconds between each character resolving       |
| `delay`              | `number`                                     | `0`                     | Milliseconds before the first character resolves    |
| `scrambleInterval`   | `number`                                     | `40`                    | Milliseconds between scramble updates               |
| `characters`         | `string`                                     | letters, digits, symbols | Characters used for the scramble                   |
| `order`              | `'start' \| 'end' \| 'center' \| 'random'`   | `'start'`               | Which characters resolve first                      |
| `trigger`            | `'view' \| 'mount'`                          | `'view'`                | Start when scrolled into view, or at once           |
| `replayOnHover`      | `boolean`                                    | `false`                 | Play again when the pointer enters the text         |
| `scrambledClassName` | `string`                                     | `'text-primary'`        | Classes for characters that are still scrambled     |
| `onComplete`         | `() => void`                                 | None                       | Called when the text is fully resolved              |
| `as`                 | `'p' \| 'span' \| 'div' \| 'h1' \| 'h2' \| 'h3'` | `'p'`           | Element to render                                   |

---

**Component Path:** `decrypting/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
