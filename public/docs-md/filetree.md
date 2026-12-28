# Shadcn File Tree 

A file tree for showing folders and files. Folders open and close smoothly, files get an icon from their extension, and the chosen file is highlighted. It follows your theme in light and dark mode, works fully with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/filetree/filetree-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/filetree/examples/controlled.tsx`

## Search Filter

Filter the nodes yourself and pass the result in. A new `key` opens every folder again each time the search text changes.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/filetree/examples/filter.tsx`

## Small Tree

`size="sm"` tightens the rows, and `showGuides={false}` removes the vertical lines. Good for sidebars.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/filetree/examples/small.tsx`

## Custom Icons

Give any node an `icon` to replace the one picked from its name.

```tsx
const nodes: FileTreeNode[] = [
  { name: "notes.txt", icon:  },
];
```

## Keyboard

| Key                    | Action                                                          |
| ---------------------- | --------------------------------------------------------------- |
| `Tab`                  | Moves focus into and out of the tree                            |
| `ArrowDown` `ArrowUp`  | Moves to the next or previous visible item                      |
| `ArrowRight`           | Opens a closed folder, or moves to its first item               |
| `ArrowLeft`            | Closes an open folder, or moves to its parent folder            |
| `Home` `End`           | Moves to the first or last visible item                         |
| `Enter` `Space`        | Opens or closes a folder, or selects a file                     |
| `*`                    | Opens every folder at the current level                         |
| Letters                | Jumps to the next item whose name starts with what you type     |

## Accessibility

- It follows the ARIA tree pattern: `role="tree"`, `treeitem` and `group`, with `aria-expanded`, `aria-selected` and `aria-level` set for you.
- Only one item is in the tab order at a time. Arrow keys move between items, so Tab never gets stuck in a long list.
- Items inside a closed folder are hidden from the keyboard and screen readers.
- Give the tree a name with `label`, such as `label="Project files"`.
- Animations are turned off when the user prefers reduced motion.

## Props

### FileTree

| Prop               | Type                                    | Default       | Description                                           |
| ------------------ | --------------------------------------- | ------------- | ----------------------------------------------------- |
| `nodes`            | `FileTreeNode[]`                        | None             | The files and folders to show                         |
| `value`            | `string \| null`                        | None             | Selected file id, for controlled use                  |
| `defaultValue`     | `string \| null`                        | `null`        | File selected at the start                            |
| `onValueChange`    | `(id: string, node: FileTreeNode) => void` | None          | Called when a file is selected                        |
| `expanded`         | `string[]`                              | None             | Ids of open folders, for controlled use               |
| `defaultExpanded`  | `string[] \| 'all'`                     | `[]`          | Folders open at the start                             |
| `onExpandedChange` | `(ids: string[]) => void`               | None             | Called when folders open or close                     |
| `showGuides`       | `boolean`                               | `true`        | Shows vertical lines next to open folders             |
| `size`             | `'sm' \| 'md'`                          | `'md'`        | Row size                                              |
| `label`            | `string`                                | `'File tree'` | Accessible name of the tree                           |
| `className`        | `string`                                | None             | Extra classes                                         |

### FileTreeNode

| Prop       | Type              | Default | Description                                         |
| ---------- | ----------------- | ------- | --------------------------------------------------- |
| `name`     | `string`          | None       | Text shown for the item                             |
| `id`       | `string`          | path    | Unique id, such as `src/App.tsx`                    |
| `children` | `FileTreeNode[]`  | None       | Makes the node a folder                             |
| `icon`     | `ReactNode`       | None       | Replaces the icon picked from the name              |

## Troubleshooting

- **A folder does not open.** In controlled mode, update your `expanded` state inside `onExpandedChange`.
- **Two items highlight or toggle together.** Their ids are the same. Give one of them its own `id`.
- **The tree resets when I type in my search box.** That is the `key` trick from the filter demo. Remove the `key` if you want folders to keep their state.

---

**Component Path:** `filetree/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
