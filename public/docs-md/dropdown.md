# Shadcn Dropdown Menu 

A menu of actions or options that opens from a button. It has the same API as the shadcn/ui Dropdown Menu but needs no extra packages: plain React and Tailwind CSS, with full keyboard support.

## Features

- **Keyboard support**: Enter, Space or ↓ opens the menu; ↑ ↓ Home End move between items; typing a letter jumps to an item; Enter or Space chooses; ESC closes and returns focus to the button
- **Closes when done**: choosing an item, pressing Tab or clicking outside closes the menu
- **Accessible**: the button announces that it opens a menu and whether it is open; items use menu roles
- **Composable**: labels, groups, separators, keyboard shortcuts, disabled and destructive items
- **Theme aware**: uses your theme tokens in light and dark mode
- **No dependencies**: just React and the `cn` helper

## Basic Example

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dropdown/examples/basic-dropdown.tsx`

## Simple Dropdown

A minimal dropdown example with basic menu items.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dropdown/examples/simple-dropdown.tsx`

## User Profile Dropdown

A comprehensive user profile dropdown with avatar, user info, and account actions.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dropdown/examples/user-profile-dropdown.tsx`

## Notification Dropdown

A notification center dropdown with badges and action items.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/dropdown/examples/notification-dropdown.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add @seraui/dropdown
```

    Code available at: `src/app/docs/dropdown/dropdown.tsx`

## Basic Usage

```tsx

export function DropdownMenuDemo() {
  return (

        Open

        My Account
         console.log("profile")}>
          Profile
          ⇧⌘P
        
        API
        
        Log out

  );
}
```

To keep the menu open after choosing an item (for example a toggle), call `event.preventDefault()` in `onSelect`.

## API Reference

### DropdownMenu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled open state |
| `defaultOpen` | `boolean` | `false` | Initial state when uncontrolled |
| `onOpenChange` | `(open: boolean) => void` | - | Called when the menu opens or closes |

### DropdownMenuTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Use your own element (such as a `Button`) as the trigger |

### DropdownMenuContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Horizontal alignment to the trigger |
| `side` | `"bottom" \| "top"` | `"bottom"` | Opens below or above the trigger |
| `sideOffset` | `number` | `4` | Gap to the trigger in pixels |

### DropdownMenuItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSelect` | `(event: Event) => void` | - | Called when the item is chosen by click or keyboard |
| `variant` | `"default" \| "destructive"` | `"default"` | Red style for dangerous actions |
| `disabled` | `boolean` | `false` | Skipped by the keyboard and not clickable |
| `inset` | `boolean` | `false` | Adds left padding to line up with items that have icons |

### Other parts

- **`DropdownMenuLabel`**: a heading inside the menu (`inset` supported)
- **`DropdownMenuGroup`**: groups related items
- **`DropdownMenuSeparator`**: a line between groups
- **`DropdownMenuShortcut`**: a keyboard shortcut hint on the right of an item

## Keyboard

| Key | Action |
| --- | --- |
| `Enter` / `Space` / `↓` | Open the menu and focus the first item |
| `↑` | Open the menu and focus the last item |
| `↓` / `↑` | Move to the next / previous item |
| `Home` / `End` | Move to the first / last item |
| Letter | Jump to the next item that starts with it |
| `Enter` / `Space` | Choose the focused item |
| `Esc` | Close and return focus to the trigger |
| `Tab` | Close the menu |

---

**Component Path:** `dropdown/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
