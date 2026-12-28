# Shadcn Interactive Button 

Buttons that show the result of an action: a copy button that confirms the copy, and a processing button that shows progress, success and failure. Both build on the shadcn `Button` in your project, use your theme colors, and announce their result to screen readers.

## Copy Button

Copies text to the clipboard and shows a short "Copied!" confirmation. Without `textToCopy`, it copies the current page URL.

*Interactive component preview available in the web version.*} componentName="interactive-button" />

## Processing Button

Runs an async task you pass in `onProcess`. Resolve to `true` for success, or `false` (or throw) for failure. The button resets after `resetAfter` milliseconds.

*Interactive component preview available in the web version.*} componentName="interactive-button" />

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add @seraui/interactive-button
```

    Code available at: `src/app/docs/interactive-button/interactive-button.tsx`

## Usage

```tsx

 {
  const res = await fetch("/api/export");
  return res.ok;
}}>
  Download file

```

## Props

### CopyButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `textToCopy` | `string` | current page URL | Text to copy |
| `successDuration` | `number` | `2000` | How long "Copied!" stays, in ms |
| `label` | `string` | `"Copy code"` | Button text |
| `copiedLabel` | `string` | `"Copied!"` | Text after copying |

### ProcessingButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onProcess` | `() => Promise` | - | The task to run |
| `processingLabel` | `string` | `"Processing..."` | Text while running |
| `successLabel` | `string` | `"Complete!"` | Text on success |
| `errorLabel` | `string` | `"Failed"` | Text on failure |
| `resetAfter` | `number` | `2000` | When to reset to the start state, in ms |

Both also accept the props of your `Button`, such as `size` and `disabled`.

---

**Component Path:** `interactive-button/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
