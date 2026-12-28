# Shadcn Number Ticker 

A number that counts up (or down) to its value. It formats currency, percentages and compact numbers with the browser's own number formatting, starts when it scrolls into view, and keeps counting smoothly if the value changes. No dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/ticker/ticker-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/ticker/examples/stats.tsx`

## Count Down

Set `from` higher than `value` to count down.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/ticker/examples/countdown.tsx`

## Changing The Value

When `value` changes, the number counts from where it is now to the new value. The first demo above has a button that sets a random value.

## Accessibility

- Screen readers read the final value right away. The moving digits are hidden with `aria-hidden`, so they aren't read out one by one.
- Under `prefers-reduced-motion`, the final value is shown at once.

## Props

| Prop            | Type                       | Default      | Description                                              |
| --------------- | -------------------------- | ------------ | -------------------------------------------------------- |
| `value`         | `number`                   | None            | The number to count to                                   |
| `from`          | `number`                   | `0`          | Where the first count starts                             |
| `duration`      | `number`                   | `2000`       | Milliseconds for one count                               |
| `delay`         | `number`                   | `0`          | Milliseconds to wait before counting                     |
| `decimalPlaces` | `number`                   | `0`          | Digits after the decimal point                           |
| `locale`        | `string`                   | `'en-US'`    | Locale for separators, such as `de-DE`                   |
| `notation`      | `'standard' \| 'compact'`  | `'standard'` | `compact` shows 1.2K or 3.4M                             |
| `prefix`        | `string`                   | `''`         | Text before the number, such as `$`                      |
| `suffix`        | `string`                   | `''`         | Text after the number, such as `%`                       |
| `trigger`       | `'view' \| 'mount'`        | `'view'`     | Start when scrolled into view, or at once                |
| `onComplete`    | `() => void`               | None            | Called when a count finishes                             |
| `className`     | `string`                   | None            | Classes for size, weight and color                       |

---

**Component Path:** `ticker/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
