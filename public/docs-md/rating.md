# Star Rating 

A star rating built on radio inputs. Arrow keys change the value, hover previews it, and `readOnly` shows a static score.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/rating/rating-view.tsx`

## Installation

    CLI
    Manual

    ```bash
npx shadcn@latest add "https://seraui.com/registry/rating.json"
```

Copy the component into your project. It needs no extra packages.

Code available at: `src/app/docs/rating/rating.tsx`

## Usage

```tsx

 console.log(n)} label="Product rating" />
```

## API Reference

### Rating

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | `0` | Controlled or initial value. |
| `onValueChange` | `(value: number) => void` | - | Called when the rating changes. |
| `max` | `number` | `5` | Number of stars. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Star size. |
| `readOnly` | `boolean` | `false` | Show the score without input. |
| `label` | `string` | `"Rating"` | Accessible label. |

## Accessibility

- The rating is a radio group with a label for each star, and a read-only rating is announced as "n out of 5".
- Arrow keys change the value; the focused star shows a ring.
- Animations turn off for reduced motion.

---

**Component Path:** `rating/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
