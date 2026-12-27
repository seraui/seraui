# Volume Slider 

A volume slider on a native range input, so keyboard and touch work by default. The icon changes with the level.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/volume-slider/volume-slider-view.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add "https://seraui.com/registry/volume-slider.json"
```

Copy the component into your project. It needs no extra packages.

Code available at: `src/app/docs/volume-slider/volume-slider.tsx`

## Usage

```tsx

 console.log(v)} />
```

## API Reference

### VolumeSlider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | `50` | Controlled or initial level. |
| `onValueChange` | `(value: number) => void` | - | Called as the slider moves. |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Range settings. |
| `label` | `string` | `"Volume"` | Accessible label. |
| `showValue` | `boolean` | `true` | Show the percentage. |

## Accessibility

- The slider is a native range input, so arrow keys, Home, End, touch and screen readers work.
- Pass `label` so the slider has an accessible name.

---

**Component Path:** `volume-slider/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
