# Shadcn NFT Marketplace Card 

A card for one NFT in a marketplace grid. It shows the artwork, a live auction countdown, a like button, the title, the creator, the last bid, the price and a bid button. Without an `image`, it draws a gradient artwork from the title, so the demo needs no pictures from other sites. The countdown ticks every second, switches to "Ended" and disables the button when the auction is over. It follows your theme, lifts a little on hover (not for reduced motion), and has no dependencies. The page used to show a whole marketplace with a title and 12 fixed cards. Now it is one card that you place in your own grid.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/nftmarketplace/nftmarketplace-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/nftmarketplace/examples/states.tsx`

## Clickable Card

Pass `href`, and the title becomes a link that covers the whole card. The like and bid buttons stay separate and keep working.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/nftmarketplace/examples/link.tsx`

## Accessibility

- The artwork is decoration (empty `alt`), because the title says what the card is.
- The like button has `aria-pressed` and a label with the NFT name, such as "Like Ethereal Dreams".
- The countdown has `role="timer"`, which does not announce every second.
- With `href`, the title is a real link, and its focus ring goes around the whole card.
- Under `prefers-reduced-motion`, the card does not lift and the image does not zoom.

## Props

### NftCard

It also accepts every normal `article` prop.

| Prop            | Type                       | Default     | Description                                                  |
| --------------- | -------------------------- | ----------- | ------------------------------------------------------------ |
| `title`         | `string`                   | None           | Name of the NFT                                              |
| `image`         | `string`                   | None           | Image address. A gradient made from the title if left out    |
| `creator`       | `string`                   | None           | Creator or collection name                                   |
| `price`         | `string \| number`         | None           | Current price                                                |
| `currency`      | `string`                   | `"ETH"`     | Text after the price                                         |
| `priceLabel`    | `string`                   | `"Price"`   | Text above the price                                         |
| `lastBid`       | `string`                   | None           | Last bid, under the title                                    |
| `endsAt`        | `Date \| number`           | None           | When the auction ends. Without it, there is no timer         |
| `edition`       | `string`                   | None           | Edition label on the artwork, such as `"1/1"`                |
| `liked`         | `boolean`                  | None           | Like state, for a controlled card                            |
| `defaultLiked`  | `boolean`                  | `false`     | Starting like state                                          |
| `onLikedChange` | `(liked: boolean) => void` | None           | Called when the like button is pressed                       |
| `onAction`      | `() => void`               | None           | Called by the button. Without it, there is no button         |
| `actionLabel`   | `string`                   | `"Place bid"` | Text of the button                                         |
| `href`          | `string`                   | None           | Makes the title a link that covers the card                  |
| `className`     | `string`                   | None           | Classes for the card                                         |

`formatTimeLeft(ms)` is also exported, if you need the same time text elsewhere.

## Upgrading

The old file exported `NftMarketplace`, a full page with a heading, a Google font import and 12 hard-coded cards with Pinterest images. It is now `NftCard`, the default export of `nftmarketplace.tsx`, and you build the grid.

- Props changed. `imageUrl` is now `image`, `highestBid` is now `lastBid`, and `timeLeft` text is replaced by `endsAt`, which counts down.
- The card no longer loads pictures from other sites or a web font.
- The like button now works. It was a button that did nothing.
- The card uses your theme instead of fixed white, black and gray, and it has no separate mobile text sizes that hid the clock text.

---

**Component Path:** `nftmarketplace/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
