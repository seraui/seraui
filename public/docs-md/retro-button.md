# Shadcn Retro Button 

A chunky button with a thick border and a hard, offset shadow. On hover, it moves a little towards the shadow, and when pressed, it sinks all the way into it, like a real key. It has five variants, four sizes, a loading state that keeps the button's width, icon support, and an `asChild` option for links. The border and shadow follow your theme (pure black in light mode, white in dark mode), the focus ring is always visible, and the press animation stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-button/retro-button-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-button/examples/icons.tsx`

## Loading

With `loading`, the button shows a spinner and blocks clicks. The label stays in place but is hidden, so the button keeps its width, and screen readers hear "Loading".

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-button/examples/loading.tsx`

## As A Link

`asChild` renders your single child, such as an `` or a Next.js `Link`, with the button's styles. It keeps the real link behavior.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-button/examples/link.tsx`

## Accessibility

- It is a real `button`, so Tab, Enter and Space work, and the focus ring is always visible.
- While loading, the button is disabled and has `aria-busy`, and a hidden "Loading" text is read out.
- With `asChild`, a disabled or loading link gets `aria-disabled` and no pointer events. Keep in mind that a link cannot be disabled completely, so also guard its action.
- The hover and press movement stops under `prefers-reduced-motion`.
- The clickable area is 4px bigger than the button on every side, so the button never slides out from under the pointer while it moves.
- Text is black on the green and white on the destructive red. Check contrast if you change colours.

## Props

### RetroButton

It also accepts every normal `button` prop.

| Prop        | Type                                                                | Default     | Description                                          |
| ----------- | ------------------------------------------------------------------- | ----------- | ---------------------------------------------------- |
| `variant`   | `"default" \| "secondary" \| "outline" \| "destructive" \| "link"`  | `"default"` | Look of the button                                   |
| `size`      | `"sm" \| "default" \| "lg" \| "icon"`                              | `"default"` | Size of the button                                   |
| `loading`   | `boolean`                                                           | `false`     | Show a spinner and block clicks                      |
| `asChild`   | `boolean`                                                           | `false`     | Render the single child with the button's styles     |
| `disabled`  | `boolean`                                                           | `false`     | Turn the button off                                  |
| `type`      | `"button" \| "submit" \| "reset"`                                   | `"button"`  | Type of the button                                   |
| `className` | `string`                                                            | None           | Extra classes                                        |

`retroButtonVariants` is also exported, so you can give the same look to your own elements.

## Upgrading

The default export is still the button, but its file is now `retro-button.tsx` (was `retro-btn.tsx`), and it is also exported as `RetroButton`.

- The size `md` is now `default`. `md` still works as an alias.
- A new `destructive` variant was added.
- Buttons are now `type="button"` unless you say otherwise. Before, they were `type="submit"` inside forms.
- The border and shadow now follow your theme. In dark mode, the shadow is white and the border is white too. Before, the border stayed black.
- On hover the button now moves 2px, and sinks 4px when pressed. Before, it jumped the full 4px on hover and had no pressed state.
- The clickable area is bigger than the button, which fixes a flicker when the pointer was at the edge.
- The loading spinner no longer changes the width of the button.
- The page used to include ten example components in one folder. They are replaced by a short demo and three examples.

---

**Component Path:** `retro-button/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
