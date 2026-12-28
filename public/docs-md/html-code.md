# Shadcn HTML Code Runner 

Show an HTML snippet with a live preview and a highlighted code tab. The preview runs in a sandboxed frame with the Tailwind CDN, follows your light or dark theme, and the code tab has line numbers and a copy button.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/html-code/examples/html-code-demo.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/html-code/examples/card.tsx`

### Code First

Open the code tab first with `defaultTab="code"`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/html-code/examples/code-first.tsx`

## API Reference

### HtmlCodeTabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | - | The HTML to preview and show. `htmlContent` is the older name |
| `title` | `string` | `'Preview'` | Label of the preview tab |
| `fileName` | `string` | `'index.html'` | Label of the code tab |
| `height` | `number \| string` | `360` | Height of the panel, in px or any CSS length |
| `tailwind` | `boolean` | `true` | Load the Tailwind CDN in the preview |
| `defaultTab` | `'preview' \| 'code'` | `'preview'` | Tab that is open first |
| `className` | `string` | - | Classes for the outer box |

## Notes

- The preview loads Tailwind from its CDN, so it needs an internet connection. Set `tailwind={false}` to preview plain HTML and CSS without it.
- The frame is sandboxed with `allow-scripts` only. Snippets can run scripts but cannot reach the page around them, cookies or other sites' data.
- Links and form submits are blocked in the preview, so clicking them does nothing instead of loading another page.
- Only pass snippets you wrote or trust. The preview runs whatever it is given.

## Accessibility

- The tabs are a real `tablist`. Left and right arrow keys switch them, and each panel is labeled by its tab.
- The preview frame has a title, and the copy and reload buttons have names. "Code copied" is announced.
- The code panel is focusable, so keyboard users can scroll long snippets.

---

**Component Path:** `html-code/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
