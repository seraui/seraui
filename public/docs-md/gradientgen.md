# Shadcn Gradient Generator 

Build a CSS gradient by eye and copy the code. Choose linear, radial or conic, edit up to eight colour stops (each with its own colour and position), set the angle or the centre, or start from one of 24 presets. The result copies as CSS, a Tailwind class, animated CSS or JSON. It is one React component with no dependencies, and the whole file is all you install.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradientgen/gradientgen-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradientgen/examples/simple.tsx`

## Paint Your Page

`onChange` lets you use the gradient anywhere. `GradientPreview` draws a box with any gradient value and shows your content on top.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/gradientgen/examples/hero.tsx`

## Helpers

```tsx

const value = defaultGradient();
buildGradient(value); // "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)"
exportGradient(value, "tailwind"); // "bg-[linear-gradient(135deg,#4f46e5_0%,#06b6d4_100%)]"
```

The animated output turns the angle with a `@property` rule for linear and conic gradients, and slides the background for radial ones. It switches the animation off for people who prefer reduced motion.

## Accessibility

- Every control has a label: the sliders, the colour pickers and the hex boxes. Type and format buttons use `aria-pressed`, and the direction arrows have names such as "To top right".
- A wrong hex value is marked `aria-invalid` and goes back to the last good colour when you leave the field.
- The preview is an image with the CSS as its description. The code box can be reached with the keyboard.
- Preset swatches are buttons with names, and the copy result is announced.

## Props

### GradientGenerator

| Prop | Type | Default | Description |
|---|---|---|---|
| defaultValue | GradientValue | indigo to cyan, 135° | The first gradient: type, angle, x, y and stops. |
| presets | GradientPreset[] | 24 presets | The list in the preset grid, as name and colors. |
| showPresets | boolean | true | Show the preset grid. |
| showOutput | boolean | true | Show the code box. |
| onChange | (value, css) => void | None | Called when anything changes. |

### GradientPreview

| Prop | Type | Default | Description |
|---|---|---|---|
| value | GradientValue | None | The gradient to draw. |
| className | string | None | Size and shape of the box. |

## Upgrading

- The component is one file now. Before, the registry installed only `gradientgen.tsx`, and it imported six more files that were not included.
- The packages `lucide-react`, `next-themes` and `clsx` are no longer needed.
- Colour stops now have their own positions, and you can add up to eight and remove down to two. The "smooth" option is gone, because the browser already blends colours.
- New: Tailwind and JSON output, an animated CSS output with a speed, a direction pad, a centre for conic gradients, and a reverse button.
- Removed: the live animation of the preview, the history list, and the JSON file import and download. Copy the JSON instead.

---

**Component Path:** `gradientgen/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
