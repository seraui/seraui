# Shadcn Code Profile Card 

A developer profile shown as code in an editor window. Give it your data and it builds the syntax colors, line numbers, a copy button and the status bar. It follows your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/codeprofile/codeprofile-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/codeprofile/examples/custom.tsx`

### Minimal

Turn off the window dots, line numbers and status bar.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/codeprofile/examples/minimal.tsx`

### Team

Cards are responsive, so you can put them in a grid.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/codeprofile/examples/team.tsx`

## API Reference

### CodeProfileCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Record` | - | The fields to show, in order |
| `variableName` | `string` | `'coder'` | Name of the constant on the first line |
| `fileName` | `string` | `'coder.js'` | File name in the title bar |
| `language` | `string` | `'JavaScript'` | Language in the status bar |
| `itemsPerLine` | `number` | `4` | Array items per line |
| `windowControls` | `boolean` | `true` | Show the window dots |
| `lineNumbers` | `boolean` | `true` | Show line numbers |
| `copyable` | `boolean` | `true` | Show the Copy button |
| `statusBar` | `boolean` | `true` | Show the status bar |
| `className` | `string` | - | Additional CSS classes |

Also exported: `buildProfileLines(data, variableName, itemsPerLine)`, which returns the colored lines if you want to render them yourself.

## Accessibility

- The card is a labeled figure, and the code is real text that screen readers and search can read.
- Line numbers and the decorative dots are hidden from screen readers and can't be selected, so copying gives only the code.
- The Copy button has a name and a focus ring.

---

**Component Path:** `codeprofile/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
