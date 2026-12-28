# Shadcn Text Animation Components 

Dependency-free animated text for React and Tailwind CSS. Everything runs on CSS keyframes, follows your theme, keeps the text readable for screen readers, and stops moving when the user prefers reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/text-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/all-effects.tsx`

## Word By Word

Set `by="word"` to animate whole words. A larger `stagger` slows the reveal down.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/by-word.tsx`

## Typewriter

Types a word, pauses, deletes it, and moves to the next one. With reduced motion it shows the first word.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/typewriter.tsx`

## Morphing Text

Cross-fades between words with a blur. All words share one grid cell, so the layout never jumps.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/morphing.tsx`

## Shiny Text

A soft highlight sweeps across the text. It fades your foreground color to a dimmer shade and sweeps the full color across, so it shows in both light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/shiny.tsx`

## Gradient Text

A moving gradient inside the letters. Pass your own `colors` and `speed`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/gradient.tsx`

## Glitch Text

Sliced, color-split copies of the text flicker over the original. Use `onHover` to glitch only on hover or focus.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/glitch.tsx`

## Particle Text

Small dots float around the text. They use the theme primary color unless you pass `color`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/particle.tsx`

## Masked Text

Shows an image through the letters and pans slowly across it. Use a bold, large font so the image is visible.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/text/examples/masked.tsx`

## Accessibility

- `TextAnimation` and `TypewriterText` keep the full text in a screen-reader-only element and hide the animated letters with `aria-hidden`.
- `MorphingText` announces the current word with `aria-live="polite"`.
- Animations are turned off under `prefers-reduced-motion`.
- `GlitchText` with `onHover` can be focused with the keyboard.

## API Reference

### TextAnimation

| Prop       | Type                                                                        | Default      | Description                                         |
| ---------- | --------------------------------------------------------------------------- | ------------ | --------------------------------------------------- |
| `text`     | `string`                                                                    | None            | The text to animate                                 |
| `effect`   | `'slide-in' \| 'scale-in' \| 'blur-in' \| 'bounce' \| 'pop-in' \| 'wave'`    | `'slide-in'` | Animation style                                     |
| `by`       | `'character' \| 'word'`                                                     | `'character'`| What to animate one at a time                       |
| `stagger`  | `number`                                                                    | `40` / `120` | Milliseconds between units (characters / words)     |
| `duration` | `number`                                                                    | per effect   | Seconds for one unit                                |
| `delay`    | `number`                                                                    | `0`          | Milliseconds before the first unit                  |
| `once`     | `boolean`                                                                   | `true`       | Play once, or replay every time it enters the view  |
| `as`       | `'h1' \| 'h2' \| 'h3' \| 'p' \| 'span' \| 'div'`                          | `'p'`        | Element to render                                   |

### TypewriterText

| Prop          | Type       | Default | Description                              |
| ------------- | ---------- | ------- | ---------------------------------------- |
| `words`       | `string[]` | None       | Words to type, in order                  |
| `typeSpeed`   | `number`   | `70`    | Milliseconds per typed character         |
| `deleteSpeed` | `number`   | `40`    | Milliseconds per deleted character       |
| `pause`       | `number`   | `1600`  | Milliseconds to wait after a full word   |
| `loop`        | `boolean`  | `true`  | Keep cycling. When false, the last word stays |
| `cursor`      | `boolean`  | `true`  | Show the blinking cursor                 |

### MorphingText

| Prop       | Type       | Default | Description                       |
| ---------- | ---------- | ------- | --------------------------------- |
| `words`    | `string[]` | None       | Words to cycle through            |
| `interval` | `number`   | `2400`  | Milliseconds each word stays      |

### ShinyText

| Prop       | Type      | Default | Description                  |
| ---------- | --------- | ------- | ---------------------------- |
| `speed`    | `number`  | `3`     | Seconds for one sweep        |
| `disabled` | `boolean` | `false` | Turn the animation off       |

### GradientText

| Prop      | Type       | Default                          | Description                       |
| --------- | ---------- | -------------------------------- | --------------------------------- |
| `colors`  | `string[]` | `['#6366f1','#ec4899','#f59e0b']`| Two or more CSS colors            |
| `speed`   | `number`   | `6`                              | Seconds for one full cycle        |
| `animate` | `boolean`  | `true`                           | Turn the movement off             |

### GlitchText

| Prop       | Type      | Default | Description                              |
| ---------- | --------- | ------- | ---------------------------------------- |
| `children` | `string`  | None       | The text to glitch                       |
| `speed`    | `number`  | `1`     | Higher is faster                         |
| `shadows`  | `boolean` | `true`  | Red and cyan color split                 |
| `onHover`  | `boolean` | `false` | Only glitch on hover or focus            |

### ParticleText

| Prop    | Type     | Default                  | Description            |
| ------- | -------- | ------------------------ | ---------------------- |
| `count` | `number` | `28`                     | Number of particles    |
| `color` | `string` | `var(--color-primary)`   | Particle color         |

### MaskedText

| Prop    | Type     | Default | Description                        |
| ------- | -------- | ------- | ---------------------------------- |
| `image` | `string` | None       | Image URL shown through the letters|
| `speed` | `number` | `12`    | Seconds for the slow pan           |

---

**Component Path:** `text/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
