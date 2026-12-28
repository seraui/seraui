# Shadcn Amazon Gift Card 

A gift card with two jobs. In `redeem` mode, the person types a code, which formats itself into groups of four, and the card checks it, shows a spinner, and then shows an error or a "added to your balance" message. In `reveal` mode, you give the code, and the person uncovers it by clicking the striped cover and copies it with one button. It works for any shop and any currency, has five accent colours, follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/amazongift/amazongift-view.tsx`

Try it: type `AS25NJZ1KLO9` to see it accepted. Any other full code shows the error, and a short one asks for the missing characters.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/amazongift/examples/reveal.tsx`

The code is in the page from the start, only blurred and hidden behind the cover. Do not use `reveal` for a code that must stay secret from someone who can inspect the page.

## Other Shops And Currencies

Change `brand`, `amount`, `currency` and `accent`. The amount is formatted for the visitor's language, so `EUR` and `GBP` show their own symbols. Set `title`, `description`, `buttonLabel` and `note` for your own text, and `note={null}` to hide the small print.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/amazongift/examples/brands.tsx`

## Accessibility

- The code field has a label for screen readers, `aria-invalid` when the code is wrong, and its message is linked with `aria-describedby`.
- The error uses `role="alert"`, and the success message uses `role="status"`.
- The cover in `reveal` mode is a real button, so it works with Tab, Enter and Space. When the code is uncovered, the cover leaves the Tab order.
- The code is announced when it is uncovered. Before that, only dots are shown.
- White text sits on the accent colour. Choose accents with enough contrast, or use the five built in.
- Under `prefers-reduced-motion`, the cover, blur and spinner do not animate.

## Props

### GiftCard

| Prop          | Type                                           | Default                          | Description                                                       |
| ------------- | ---------------------------------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `mode`        | `"redeem" \| "reveal"`                         | `"redeem"`                       | Type a code, or uncover and copy a code you give                  |
| `brand`       | `string`                                       | `"Amazon.com"`                   | Name of the shop or service                                       |
| `amount`      | `number`                                       | `100`                            | Value of the card                                                 |
| `currency`    | `string`                                       | `"USD"`                          | ISO currency code                                                 |
| `title`       | `ReactNode`                                    | brand, amount and "Gift Card"    | Heading                                                           |
| `description` | `ReactNode`                                    | depends on `mode`                | Text under the heading                                            |
| `code`        | `string`                                       | `"AS25-NJZ1-KLO9"`               | The code to uncover, in `reveal` mode                             |
| `codeLength`  | `number`                                       | `12`                             | Characters in a code, shown in groups of 4                        |
| `onRedeem`    | `(code: string) => void \| Promise`            | None                                | Called with the code. Throw an `Error` to show its message        |
| `onReveal`    | `() => void`                                   | None                                | Called when the code is uncovered                                 |
| `buttonLabel` | `string`                                       | `"Redeem gift card"`             | Text of the main button in `redeem` mode                          |
| `note`        | `ReactNode`                                    | "Use your code within 30 days..." | Small print. `null` hides it                                     |
| `accent`      | `"violet" \| "amber" \| "emerald" \| "rose" \| "sky"` | `"violet"`            | Colour of the button, glow and highlights                         |
| `className`   | `string`                                       | None                                | Classes for the outer element                                     |

## Upgrading

The old card had a decorative "peel" that did nothing, a fixed Amazon title and a button that did not do anything. It is now `GiftCard`, which is also the default export, and the peel is a working cover in `reveal` mode. The code field now formats what is typed and checks it. The fixed dark purple colours are replaced by your theme and the `accent` prop. The punch hole at the top is now a slot, drawn with plain borders instead of a clip path.

---

**Component Path:** `amazongift/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
