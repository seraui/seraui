# Shadcn Drawer 

A drawer that slides in from any side of the screen. It has the same API as the shadcn/ui Drawer but needs no extra packages: plain React and Tailwind CSS, with focus trapping and keyboard navigation built in.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/drawer/drawer.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add @seraui/drawer
```

    Code available at: `src/app/docs/drawer/drawer.tsx`

The drawer has no dependencies beyond React and the `cn` helper.

## Features

- **Any side**: opens from the top, bottom, left or right with `direction`
- **Accessible**: focus is trapped inside and returns to the trigger on close, ESC and the overlay close it, the page behind stops scrolling, and the title and description are announced to screen readers
- **Above the page**: renders in a portal on top of sticky headers
- **Theme aware**: uses your theme tokens in light and dark mode
- **Reduced motion**: the slide turns off for users who prefer less motion

## Usage

```tsx

export function DrawerDemo() {
  return (

        Open Drawer

          Are you absolutely sure?
          This action cannot be undone.

          Submit
          
            Cancel

  );
}
```

### Sides

Use the `direction` prop. The older Sera UI `side` prop still works as an alias.

```tsx
...
...
...
...
```

### Controlled

```tsx
const [open, setOpen] = React.useState(false);

  ...

```

## API Reference

### Drawer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `direction` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Side the drawer opens from |
| `side` | same as `direction` | - | Alias kept for older Sera UI code |
| `open` | `boolean` | - | Controlled open state |
| `onOpenChange` | `(open: boolean) => void` | - | Called when the open state changes |
| `defaultOpen` | `boolean` | `false` | Initial state when uncontrolled |
| `dismissible` | `boolean` | `true` | Allow closing by overlay click or ESC |

### DrawerContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showCloseButton` | `boolean` | `true` | Shows the X button (hidden on bottom drawers, which show a handle) |

### Components

- **`DrawerTrigger`**: opens the drawer; use `asChild` to style your own button
- **`DrawerContent`**: the panel, with overlay and portal built in
- **`DrawerHeader`**, **`DrawerTitle`**, **`DrawerDescription`**: heading area
- **`DrawerFooter`**: action buttons
- **`DrawerClose`**: closes the drawer; use `asChild` on a button
- **`DrawerOverlay`**, **`DrawerPortal`**: lower-level parts for custom layouts

## Use Cases

- **Navigation menus**: mobile-friendly side navigation
- **Forms**: edit profiles, settings, or create new items
- **Details panels**: show more information without leaving the page
- **Filters**: search and filter options in a slide-out panel
- **Shopping cart**: e-commerce cart sidebar

---

**Component Path:** `drawer/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
