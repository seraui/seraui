# Love React 

A heart toggle button with a pop and burst animation. It uses `aria-pressed`, so it reads as a toggle.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/love-react/love-react-view.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add "https://seraui.com/registry/love-react.json"
```

Add the heart animations to your global CSS file, then copy the component.

```css
@theme {
  --animate-heart-pop: heart-pop 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards;
  --animate-heart-unpop: heart-unpop 0.25s cubic-bezier(0.23, 1, 0.32, 1) forwards;
  --animate-heart-burst: heart-burst 0.5s cubic-bezier(0.23, 1, 0.32, 1) forwards;

  @keyframes heart-pop {
    0% { transform: scale(0.8); }
    40% { transform: scale(1.3); filter: brightness(1.3); }
    70% { transform: scale(0.95); }
    100% { transform: scale(1); }
  }
  @keyframes heart-unpop {
    0% { transform: scale(1); }
    50% { transform: scale(0.8); }
    100% { transform: scale(1); }
  }
  @keyframes heart-burst {
    0% { transform: scale(0.4); opacity: 1; }
    100% { transform: scale(1); opacity: 0; }
  }
}
```

Code available at: `src/app/docs/love-react/love-react.tsx`

## Usage

```tsx

 console.log(liked)} />
```

## API Reference

### LoveReact

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pressed` / `defaultPressed` | `boolean` | `false` | Controlled or initial state. |
| `onPressedChange` | `(pressed: boolean) => void` | - | Called when toggled. |
| `color` | `string` | `rgb(255 91 137)` | Heart color. |
| `size` | `number` | `50` | Size in pixels. |

## Accessibility

- The heart is a button with `aria-pressed`, so it reads as a toggle.
- The pressed state is shown by fill, not only by color change in the outline.
- The pop and burst animations turn off for reduced motion.

---

**Component Path:** `love-react/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
