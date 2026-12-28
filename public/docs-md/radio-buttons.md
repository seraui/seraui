# Shadcn Radio Buttons 

An accessible radio group built on native inputs, with four looks: classic radio, bordered card, icon tile and segmented control.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/radio-buttons/radio-buttons-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/radio-buttons/examples/payment-method.tsx`

### Select Service (Tile)

The `tile` variant stacks the icon above the label and adds a check badge to the chosen tile.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/radio-buttons/examples/select-service.tsx`

### Plan Toggle (Segmented)

The `segmented` variant is a compact pill control, in three sizes.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/radio-buttons/examples/plan-toggle.tsx`

## API Reference

### RadioGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial value when uncontrolled. |
| `onValueChange` | `(value: string) => void` | - | Called when the selection changes. |
| `variant` | `"default" \| "card" \| "tile" \| "segmented"` | `"default"` | Visual style of the items. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` (`"horizontal"` for tile and segmented) | Layout direction. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Indicator and segment size. |
| `name` | `string` | generated | Input name for form submission. |
| `disabled` | `boolean` | `false` | Disable every item. |
| `required` | `boolean` | `false` | Mark the group as required. |

### RadioGroupItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Unique value of the option. |
| `label` | `ReactNode` | - | Main text and accessible name. |
| `description` | `ReactNode` | - | Helper text (default and card looks). |
| `icon` | `ReactNode` | - | Icon for the card, tile and segmented looks. |
| `disabled` | `boolean` | group value | Disable this option. |
| `labelClassName` | `string` | - | Classes for the outer label. |

## Accessibility

- Radio groups use native radio inputs inside a `radiogroup`, so arrow keys, Tab, form submission and screen readers behave as expected.
- Give each group an `aria-label` or a visible heading, and keep option labels meaningful.
- The selected state is shown by the indicator, border and fill, not by color alone. Focus shows a ring on the active option.
- Animations turn off for reduced motion.

---

**Component Path:** `radio-buttons/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
