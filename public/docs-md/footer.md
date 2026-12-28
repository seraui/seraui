# Shadcn Footer Section 

A footer built from small parts that you place in any order: a brand with a short text, titled link columns, social icons, a newsletter form, and a bottom row with the copyright and legal links. The layout follows the width of the footer, not the screen: the link columns are two per row when narrow, three from 576px and four from 896px, and a narrow column gets the same treatment. It follows your theme, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/footer/footer-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/footer/examples/minimal.tsx`

## With Newsletter

`FooterNewsletter` is an email form. Pass `onSubscribe` with your own function; it can return a promise, the button shows a waiting state, and the result is announced to screen readers. If the function throws, an error message is shown. This demo uses `tone="inverted"`, which swaps the colours: dark in light mode, light in dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/footer/examples/newsletter.tsx`

## Compact Bar

For apps: one slim row with the copyright, a status text, legal links and social icons. It stacks on a narrow width.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/footer/examples/compact.tsx`

## Big Word Mark

A large faded brand name under the links, with the columns on the right. The word mark is decoration, so it is hidden from screen readers, and its size follows the width of the footer. A good ending for a landing page.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/footer/examples/big.tsx`

## Accessibility

- The footer is a real `footer` landmark. Each `FooterColumn` is a `nav` named by its title, and the legal links and social icons are named lists.
- Social icons are links with a text label, such as "GitHub", and the icon itself is hidden from screen readers.
- The email field has a visible label and `autocomplete`, and the result of the form is a polite status message.
- All links and buttons have a visible focus ring, and the "New" tag is plain text next to the link.
- Hover and colour changes do not animate under `prefers-reduced-motion`.

## Props

### Footer

It also accepts the normal `footer` props.

| Prop   | Type                                  | Default     | Description                                   |
| ------ | ------------------------------------- | ----------- | --------------------------------------------- |
| `tone` | `"default"`, `"muted"` or `"inverted"` | `"default"` | Background and colours of the footer           |

### Parts

| Part               | Props                                                       | What it does                                                    |
| ------------------ | ----------------------------------------------------------- | --------------------------------------------------------------- |
| `FooterGrid`       | `div` props                                                 | The top row: the brand, then the columns                        |
| `FooterColumns`    | `div` props                                                 | Wraps the link columns by the width of the footer               |
| `FooterBrand`      | `logo`, `description`. Children go below                    | Logo, short text and anything extra, such as social icons        |
| `FooterColumn`     | `title`                                                     | A titled `nav` with a list of links                             |
| `FooterLink`       | `badge`, `asChild`, and link props                          | One link, in a list item                                        |
| `FooterSocial`     | `links`: `network`, `href`, `label`. And `label`            | Icon links: `github`, `x`, `linkedin`, `youtube`, `instagram`   |
| `FooterNewsletter` | `title`, `description`, `buttonLabel`, `onSubscribe`        | An email form with a status message                             |
| `FooterBottom`     | `div` props                                                 | The bottom row under a line                                     |
| `FooterCopyright`  | `owner`, `year`. Children replace "All rights reserved."    | The copyright line                                              |
| `FooterLegal`      | `label`. Put `FooterLink` inside                            | A short row of links, such as Privacy and Terms                 |

`footerVariants` is also exported.

## Upgrading

The file is now `footer.tsx` and holds one reusable `Footer` made of parts. Before, the page had three separate footers with fixed text and links to copy.

- Removed: the fixed text and links inside the files, the many inline icons, and the repeated hover classes. You write the links as parts.
- New: a footer that follows its own width, three tones, a newsletter form, social icons with labels, and landmarks for each column.
- Colours now come from your theme, so dark mode works without extra classes.
- The registry name `footer` is unchanged, so `add footer.json` still works, but the installed file is different. The old `footer2` and `footer3` files are merged into this one.

---

**Component Path:** `footer/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
