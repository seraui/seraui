# Shadcn Command Prompt 

A prompt box for AI chat apps. The text area grows as you type, `/` opens a command menu, the `+` menu attaches files and turns tools on, and you can pick a model. While a reply streams, the send button becomes a stop button. Plain React and Tailwind CSS, no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/prompt/prompt-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/prompt/examples/basic.tsx`

### Slash Commands

Pass `commands`. Typing `/` opens the menu; pick with ↑ ↓ and Enter or Tab. The chosen command shows as a chip and is sent with the message. Backspace in an empty box removes it.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/prompt/examples/commands.tsx`

### Attachments, Tools and Model

The `+` menu attaches files and turns `tools` on; active tools show as chips you can remove. `models` adds a model picker. Everything is passed to `onSubmit`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/prompt/examples/tools.tsx`

## API Reference

### PromptInput

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(data: PromptSubmit) => void` | - | Called on Enter or send with `text`, `command`, `tools`, `model` and `files` |
| `value` / `defaultValue` | `string` | `''` | Controlled or initial text |
| `onValueChange` | `(value: string) => void` | - | Called on every change |
| `placeholder` | `string` | `'Ask anything...'` | Placeholder text |
| `commands` | `PromptCommand[]` | `[]` | Slash commands: `{ id, label, description?, icon? }` |
| `tools` | `PromptTool[]` | `[]` | Tools in the + menu: `{ id, label, icon? }` |
| `defaultTools` | `string[]` | `[]` | Tool ids turned on at start |
| `allowAttachments` | `boolean` | `true` | Show "Attach files" in the + menu |
| `models` | `string[]` | `[]` | Models in the picker; hidden when empty |
| `defaultModel` | `string` | first model | Selected model at start |
| `loading` | `boolean` | `false` | Shows the stop button |
| `onStop` | `() => void` | - | Called by the stop button |
| `disabled` | `boolean` | `false` | Turns the box off |
| `maxHeight` | `number` | `200` | Max text area height in px |
| `footer` | `React.ReactNode` | - | Small text under the box |

## Keyboard

| Key | Action |
| --- | --- |
| `Enter` | Send |
| `Shift` + `Enter` | New line |
| `/` | Open commands (at the start of an empty message) |
| `↑` `↓` then `Enter` / `Tab` | Pick a command |
| `Esc` | Close a menu |
| `Backspace` | Remove the command chip when the box is empty |

## Accessibility

- The command menu uses the listbox pattern, so screen readers announce the highlighted command.
- Every icon button has a name, such as "Send message", "Stop generating" and "Turn off Web search".
- In the chat demo, new messages are announced as they arrive.

---

**Component Path:** `prompt/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
