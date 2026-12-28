# Shadcn Sparkles Text 

Little four-point stars twinkle on and around your text. Each one fades out and reappears somewhere new, so the glitter never repeats. It uses one CSS animation with no dependencies, keeps the text readable for screen readers, and keeps the stars static for people who prefer reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/sparklestext/sparklestext-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/sparklestext/examples/palettes.tsx`

## Inline

`SparklesText` is an inline element, so you can sparkle a few words inside a sentence. Use fewer, smaller stars for short text.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/sparklestext/examples/inline.tsx`

## Accessibility

- The text is rendered normally. The stars are hidden with `aria-hidden` and ignore the pointer.
- Under `prefers-reduced-motion` the stars stay static without twinkling.

## Props

| Prop           | Type                                              | Default                 | Description                                  |
| -------------- | ------------------------------------------------- | ----------------------- | -------------------------------------------- |
| `children`     | `ReactNode`                                       | None                       | The text to sparkle                          |
| `colors`       | `string[]`                                        | `['#9E7AFF','#FE8BBB']` | Star colors, picked at random                |
| `sparkleCount` | `number`                                          | `14`                    | Number of stars                              |
| `sparkleSize`  | `number`                                          | `14`                    | Average star size in pixels                  |
| `as`           | `'span' \| 'p' \| 'div' \| 'h1' \| 'h2' \| 'h3'` | `'span'`                | Element to render                            |
| `className`    | `string`                                          | None                       | Text color, size and other classes           |

---

**Component Path:** `sparklestext/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
