# Shadcn Pricing Section 

A pricing section built from small parts that you place in any order: a header, a monthly and yearly switch, plan cards, prices, feature lists, buttons and a table that compares plans. One card can be featured with a coloured border and a tag. The prices change with the billing period and fade in when they do. The cards line up by the width of the section, not the screen: three plans are in one column under 576px and in three columns above it, and a narrow column gets the same treatment. It follows your theme, works with the keyboard, uses `motion` for the price fade, and the movement stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pricing/pricing-view.tsx`

Press the switch to see the prices change.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pricing/examples/simple.tsx`

## Compare Plans

`PricingTable` compares plans feature by feature. A row value of `true` shows a check, `false` shows a dash, and text is shown as is. Set `featured` to the index of a plan to highlight its column. With `columns={4}` the cards are in one column, then two, then four as the section gets wider, and the table scrolls sideways when it does not fit.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pricing/examples/compare.tsx`

## Inverted Card

`tone="inverted"` swaps the colours of one card: dark in light mode, light in dark mode. Text, checks, borders and the button all adapt, and it is a good way to make a plan stand out. Here the middle card is a little taller, and the section has a soft colour behind it through `className`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pricing/examples/inverted.tsx`

## Price By Seat

`PricingPrice` takes numbers, so the price can come from your own state. This demo uses a native range slider (it works with the keyboard and screen readers) and calculates the monthly and the yearly price from the number of seats. Set `announce={false}` so a screen reader does not read every step of the slider, and describe the slider with `aria-valuetext`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/pricing/examples/seats.tsx`

## Accessibility

- The billing switch is a `radiogroup` with a label. The arrow keys move between monthly and yearly, and only the chosen option is in the Tab order.
- The price is a polite live region, so a screen reader announces the new price after the switch.
- A feature that is included or not has hidden text saying so, and a not included feature is also struck through, so it is not shown by colour alone.
- The comparison table is a real `table` with a caption, column and row headers, and it can be scrolled with the keyboard.
- Buttons and links have a visible focus ring.
- Under `prefers-reduced-motion`, the price fade, the button press and the hover shadow do not animate.

## Props

### Pricing

It also accepts the normal `section` props.

| Prop             | Type                           | Default     | Description                                  |
| ---------------- | ------------------------------ | ----------- | -------------------------------------------- |
| `defaultPeriod`  | `"monthly" \| "yearly"`        | `"monthly"` | Starting period when you do not control it   |
| `period`         | `"monthly" \| "yearly"`        | None           | Controlled billing period                    |
| `onPeriodChange` | `(period) => void`             | None           | Called when the period changes               |

### Parts

| Part                | Props                                                            | What it does                                                  |
| ------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------- |
| `PricingHeader`     | `title`, `description`, `as`: `h1`, `h2`, `h3` or `div`      | Heading and text. Children, such as the toggle, go below      |
| `PricingToggle`     | `monthlyLabel`, `yearlyLabel`, `yearlyBadge`                     | The monthly and yearly switch                                 |
| `PricingGrid`       | `columns`: `1`, `2`, `3` or `4`                              | Lays out the cards by the width of the section                |
| `PricingCard`       | `featured`, `badge`, `tone`: `default` or `inverted`             | One plan. A featured card has a coloured border and a tag     |
| `PricingCardHeader` | `name`, `description`, `as`: `h2`, `h3`, `h4` or `div`       | Name and short text of the plan                               |
| `PricingPrice`      | `monthly`, `yearly`, `currency`, `suffix`, `yearlyNote`, `announce` | The price, which follows the billing period                |
| `PricingFeatures`   | `ul` props                                                       | The list of features                                          |
| `PricingFeature`    | `included` (default `true`)                                      | One feature, with a check or a dash                           |
| `PricingButton`     | `href`, `asChild`, `variant`: `primary` or `outline`             | The plan button. Primary on a featured card, outline on others |
| `PricingTable`      | `plans`, `rows`, `featured`, `caption`                           | A table that compares plans                                   |

`pricingButtonVariants` is also exported.

## Upgrading

The file is now `pricing.tsx` and holds one reusable `Pricing` made of parts. Before, the page had four separate pricing pages to copy.

- Removed: `framer-motion` and `lucide-react`. The price fade now uses `motion`, and icons are inline SVG.
- The fixed plan data inside each file is gone. You write the plans as cards, so any number of plans, prices and features is possible.
- New: the monthly and yearly switch, a featured plan, a comparison table, and layout that follows the width of the section.
- Colours now come from your theme, so dark mode works without extra classes.
- The registry name `pricing` is unchanged, so `add pricing.json` still works, but the installed file is different.

---

**Component Path:** `pricing/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
