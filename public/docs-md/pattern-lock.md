# Pattern Lock 

A pattern lock for set and unlock flows. Draw with a mouse, finger or pen. Dots are numbered from the top left, starting at 0.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pattern-lock/pattern-lock-view.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add "https://seraui.com/registry/pattern-lock.json"
```

Copy the component into your project. It needs no extra packages.

Code available at: `src/app/docs/pattern-lock/pattern-lock.tsx`

## Usage

```tsx

// Save a pattern
 save(pattern)} />

// Check a pattern
 ok && open()} />
```

Hash the pattern before you store it, like a password, and limit retries on the server.

## API Reference

### PatternLock

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"set" \| "unlock"` | `"unlock"` | Save a new pattern, or compare with `pattern`. |
| `pattern` | `number[]` | `[]` | Saved pattern to check in unlock mode. |
| `size` | `number` | `3` | Grid size (n x n). |
| `minLength` | `number` | `4` | Minimum dots for a valid pattern. |
| `onSetPattern` | `(pattern: number[]) => void` | - | Called in set mode. |
| `onUnlock` | `(success: boolean) => void` | - | Called in unlock mode. |
| `resetDelay` | `number` | `1200` | Milliseconds before a wrong attempt clears. |

## Accessibility

- Draw with a pointer, or focus the grid and use the arrow keys to move, Space to add a dot, Enter to submit and Escape to clear.
- Still offer another way to unlock, such as a password.
- Hash the saved pattern like a password and limit retries on the server.
- Animations turn off for reduced motion.

---

**Component Path:** `pattern-lock/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
