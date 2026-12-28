# Shadcn Copy To Clipboard 

Copy buttons for text, links and commands. The icon turns into a check after a click, and an error icon shows if the browser blocks the copy. You get a single button, a ready made field, and install commands with a tab for each package manager. They follow your theme in light and dark mode, are screen reader friendly, and have no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/copybutton-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/examples/variants.tsx`

## Copy Field

A single line of text with the button built in. Good for commands, share links and API keys. Long text scrolls sideways instead of wrapping.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/examples/field.tsx`

## Code Snippet

Put a labelled button in the header of any code block.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/examples/snippet.tsx`

## Install Commands

`CommandTabs` shows one command for each package manager. Only the managers you pass in `commands` get a tab. The copy button copies the command of the open tab.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/examples/commands.tsx`

## Callbacks

`onCopy` gets the copied text, and `onError` runs when the browser blocks the copy.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/copybutton/examples/callbacks.tsx`

## Use Your Own Button

`useCopy` gives you the state without any styling, and `copyText` is the plain function.

```tsx

export function MyButton() {
  const { copied, copy } = useCopy(1500);
  return (
     copy("Hello").catch(() => {})}>
      {copied ? "Copied" : "Copy"}
    
  );
}
```

## How Copying Works

It uses the Clipboard API first. If the browser refuses, for example on a page without permission or in an older browser, it falls back to a hidden textarea. Browsers only allow copying after a user action such as a click, so call it from an event handler.

## Accessibility

- Icon only buttons have the name "Copy to clipboard". Change it with `aria-label`, for example to say what is copied.
- The result is announced to screen readers: "Copied", or "Copy failed".
- The tabs in `CommandTabs` follow the ARIA tabs pattern. Left and right arrows, Home and End move between them.
- Animations are turned off when the user prefers reduced motion.

## Props

### CopyButton

| Prop          | Type                              | Default    | Description                                        |
| ------------- | --------------------------------- | ---------- | -------------------------------------------------- |
| `text`        | `string \| () => string`           | None          | Text to copy, or a function that returns it        |
| `variant`     | `'ghost' \| 'outline' \| 'solid'` | `'ghost'`  | Look of the button                                 |
| `size`        | `'sm' \| 'md' \| 'lg'`            | `'md'`     | Size of the button                                 |
| `label`       | `string`                          | None          | Text next to the icon. Without it, icon only       |
| `copiedLabel` | `string`                          | `'Copied'` | Text shown after copying                           |
| `timeout`     | `number`                          | `2000`     | Milliseconds before it goes back to normal         |
| `onCopy`      | `(text: string) => void`          | None          | Called after a successful copy                     |
| `onError`     | `(error: unknown) => void`        | None          | Called when copying fails                          |

### CopyField

| Prop      | Type                     | Default | Description                         |
| --------- | ------------------------ | ------- | ----------------------------------- |
| `value`   | `string`                 | None       | Text shown and copied               |
| `prefix`  | `string`                 | None       | A hint before the text, such as `$` |
| `onCopy`  | `(text: string) => void` | None       | Called after a successful copy      |

### CommandTabs

| Prop            | Type                                            | Default       | Description                                    |
| --------------- | ----------------------------------------------- | ------------- | ---------------------------------------------- |
| `commands`      | `Partial>`       | None             | One command for each manager. Missing ones get no tab |
| `value`         | `PackageManager`                                | None             | Open tab, for controlled use                   |
| `defaultValue`  | `PackageManager`                                | first command | Tab open at the start                          |
| `onValueChange` | `(value: PackageManager) => void`               | None             | Called when the tab changes                    |

`PackageManager` is `'npm' | 'pnpm' | 'yarn' | 'bun' | 'deno'`.

## Troubleshooting

- **It shows "Failed".** The browser blocked the copy. This happens when the call is not inside a click or key handler, or in an iframe without clipboard permission.
- **Nothing is copied on an http page.** The Clipboard API needs https or localhost. The fallback usually works, but use https in production.
- **The text I copy is out of date.** Pass a function to `text` so it is read at the moment of the click.

---

**Component Path:** `copybutton/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
