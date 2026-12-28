# Shadcn Kbd 

A keyboard key for shortcuts and key hints, such as Ctrl + C. It uses the real `` element, follows your theme in light and dark mode, and comes with three variants, three sizes, a group for key combinations, and a pressed state. It has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/kbd/kbd-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/kbd/examples/variants.tsx`

## Sizes

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/kbd/examples/sizes.tsx`

## In A Menu

Shortcuts next to menu items. Use `variant="ghost"` and `size="sm"` to keep them quiet.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/kbd/examples/menu.tsx`

## Pressed State

`pressed` shows a key as pushed down. This demo listens to your keyboard.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/kbd/examples/live.tsx`

## Accessibility

- It renders the semantic `` element, which screen readers announce as keyboard input.
- Write keys as text, such as `Ctrl` or `Esc`. For symbols like `⌘`, add an `aria-label`, for example `⌘`.
- The `+` between keys is hidden from screen readers. Write the combination in nearby text when it matters.
- A shortcut hint is not a shortcut. You still need to handle the keys in your code.

## Props

### Kbd

| Prop        | Type                                | Default     | Description                              |
| ----------- | ----------------------------------- | ----------- | ---------------------------------------- |
| `size`      | `'sm' \| 'md' \| 'lg'`              | `'md'`      | Size of the key                          |
| `variant`   | `'default' \| 'outline' \| 'ghost'` | `'default'` | Look of the key                          |
| `pressed`   | `boolean`                           | `false`     | Shows the key as pressed                 |
| `className` | `string`                            | None           | Extra classes                            |

### KbdGroup

| Prop        | Type        | Default | Description                                          |
| ----------- | ----------- | ------- | ---------------------------------------------------- |
| `separator` | `ReactNode` | `'+'`   | Shown between the keys. `null` for none              |
| `className` | `string`    | None       | Extra classes                                        |

---

**Component Path:** `kbd/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
