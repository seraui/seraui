# Shadcn Toast Notification 

Short, temporary messages about the result of an action. The API matches the shadcn/ui toast (Sonner): add `` once, then call `toast()` from anywhere. It needs no extra packages: plain React and Tailwind CSS.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/toast-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/types.tsx`

### Description

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/description.tsx`

### Action

Add a button, for example to undo. Clicking it runs `onClick` and closes the toast. Add `cancel` for a quiet second button.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/action.tsx`

### Custom Icon

Replace the type icon with `icon`, or hide it with `icon: null`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/custom-icon.tsx`

### Message

`toast.custom()` renders your own content in the toast frame, for example a chat message with an avatar.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/message.tsx`

### Promise

`toast.promise()` shows a loading toast and turns it into success or error when the promise settles.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/promise.tsx`

### Position

Set `position` on the `Toaster` for all toasts, or on a single toast.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/positions.tsx`

### Duration

Toasts close after 4 seconds by default. Hovering or focusing a toast pauses the timer. Use `duration: Infinity` to keep it open, and `toast.dismiss()` to close toasts yourself.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/toast/examples/duration.tsx`

## API Reference

### toast(title, options)

Returns the toast `id`. Also available as `toast.success`, `toast.info`, `toast.warning`, `toast.error` and `toast.loading`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `description` | `React.ReactNode` | - | Second line under the title |
| `action` | `{ label: string; onClick: () => void }` | - | Button inside the toast |
| `cancel` | `{ label: string; onClick?: () => void }` | - | Quiet second button that closes the toast |
| `icon` | `React.ReactNode` | type icon | Custom icon; `null` hides it |
| `duration` | `number` | `4000` | Milliseconds before closing; `Infinity` keeps it open |
| `position` | `ToastPosition` | Toaster position | Where this toast appears |
| `id` | `string \| number` | auto | Pass an existing id to update that toast |
| `dismissible` | `boolean` | `true` | Show the close button |
| `onDismiss` | `() => void` | - | Called when the toast closes |

### toast.promise(promise, messages, options)

| Field | Type | Description |
| --- | --- | --- |
| `loading` | `React.ReactNode` | Shown while the promise is pending |
| `success` | `React.ReactNode \| (data) => React.ReactNode` | Shown when it resolves |
| `error` | `React.ReactNode \| (error) => React.ReactNode` | Shown when it rejects |

### toast.custom(render, options)

Renders `render(id)` inside the toast frame. Use the `id` with `toast.dismiss(id)` to close it from your content.

### toast.dismiss(id?)

Closes one toast, or all toasts when called without an id.

### Toaster

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` | `'bottom-right'` | Default position for toasts |
| `visibleToasts` | `number` | `3` | Most toasts shown at once per position |
| `className` | `string` | - | Classes for the toast list |

## Accessibility

- Toasts are announced to screen readers: errors as alerts, others as status messages.
- The timer pauses while a toast is hovered or has keyboard focus, so there is time to read it or use its action.
- Toasts slide in from the side they appear on, and the others move smoothly to make room. The motion is turned off for users who prefer reduced motion.

---

**Component Path:** `toast/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
