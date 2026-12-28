# Shadcn Text Reveal 

Reveals a sentence word by word, with a soft blur and fade, or lights it up as you scroll. It uses CSS keyframes with no dependencies, follows your theme, and always keeps the full text readable for screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/textreveal/textreveal-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/textreveal/examples/scroll.tsx`

## By Character

Set `by="character"` to reveal letter by letter. Words never break across lines.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/textreveal/examples/by-character.tsx`

## Accessibility

- The full text sits in a screen-reader-only element, and the animated words are hidden with `aria-hidden`.
- With `prefers-reduced-motion`, the text is shown at once and the scroll reveal is off.
- Use `dim` of `0.4` or more if the unrevealed text must stay readable.

## Props

| Prop       | Type                         | Default  | Description                                                        |
| ---------- | ---------------------------- | -------- | ------------------------------------------------------------------ |
| `text`     | `string`                     | None        | The text to reveal                                                 |
| `variant`  | `'blur' \| 'scroll'`         | `'blur'` | Reveal once when visible, or follow the scroll position            |
| `by`       | `'word' \| 'character'`      | `'word'` | Reveal one word or one character at a time                         |
| `stagger`  | `number`                     | `80` / `25` | Milliseconds between units (`blur` only)                        |
| `duration` | `number`                     | `0.8`    | Seconds for one unit (`blur` only)                                 |
| `once`     | `boolean`                    | `true`   | Play once, or every time the text re-enters the screen (`blur` only) |
| `dim`      | `number`                     | `0.2`    | Opacity of units not yet revealed (`scroll` only)                  |
| `as`       | `'p' \| 'h1' \| 'h2' \| 'h3' \| 'div' \| 'blockquote'` | `'p'` | Element to render                      |

---

**Component Path:** `textreveal/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
