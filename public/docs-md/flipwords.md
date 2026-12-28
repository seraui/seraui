# Shadcn Flip Words 

Cycles through a list of words inside a sentence. The old word blurs and floats away while the new one appears letter by letter. It runs on CSS keyframes with no dependencies, follows your theme, and keeps the sentence readable for screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/flipwords/flipwords-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/flipwords/examples/all-effects.tsx`

## Gradient Words

`className` is applied to the visible words, so a gradient only needs `bg-clip-text text-transparent`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/flipwords/examples/gradient.tsx`

## Width

By default the width follows the word on screen: a short word takes little room and a long word takes more, and the text after it slides smoothly. If you would rather the text after it never move, add `reserveSpace`, which keeps the width of the longest word.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/flipwords/examples/reserve-space.tsx`

## Accessibility

- Screen readers read all the words once, as a comma-separated list. The animated letters are hidden with `aria-hidden`.
- With `prefers-reduced-motion`, the letter and exit animations are turned off and the words swap directly.
- The cycle pauses while the pointer is over the words (`pauseOnHover`, on by default) and while the words are off screen.

## Props

| Prop           | Type       | Default | Description                                              |
| -------------- | ---------- | ------- | -------------------------------------------------------- |
| `words`        | `string[]` | None       | Words to cycle through                                   |
| `effect`       | `'blur' \| 'flip' \| 'slide' \| 'fade'` | `'blur'` | How words enter and leave                    |
| `duration`     | `number`   | `3000`  | Milliseconds each word stays                             |
| `stagger`      | `number`   | `40`    | Milliseconds between letters (`blur` effect only)           |
| `reserveSpace` | `boolean`  | `false` | Keep the width of the longest word. Off: the width follows the current word |
| `pauseOnHover` | `boolean`  | `true`  | Stop cycling while the pointer is over the words         |
| `className`    | `string`   | None       | Classes for the words, such as color or gradient         |

---

**Component Path:** `flipwords/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
