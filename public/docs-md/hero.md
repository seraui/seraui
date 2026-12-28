# Shadcn Hero Section 

The first thing people see on a page. This hero is built from small parts that you place in any order: a badge, a title with gradient text, a description, buttons, a row of numbers, an email form, user avatars, a logo strip and a framed area for a preview. It can be centered, left aligned, or split in two columns, and it has six backgrounds (grid, dots, glow, aurora, spotlight and rings). It follows your theme in light and dark mode, is fully responsive, needs only `class-variance-authority`, and the optional entrance animation stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/hero-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/examples/split.tsx`

## Entrance Animation And Media

Add `animate` to `Hero` and the badge, title, description, buttons and media fade in one after another. It is off by default, so the text is always in the page HTML before any script runs. Under `prefers-reduced-motion`, nothing moves. A `HeroBadge` can be a link with `asChild`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/examples/aurora.tsx`

## Minimal

Use `layout="left"` and a smaller `size` for a quiet hero, for example at the top of a docs or blog page.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/examples/minimal.tsx`

## Waitlist Form And Social Proof

`HeroForm` is an email field with a button. It checks the address, shows the error under the field, disables itself while `onSubmit` runs, and then shows `successMessage`. If `onSubmit` throws, its message is shown and the email stays in the field. `HeroAvatars` shows overlapping circles with a line of text.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/examples/waitlist.tsx`

## Logos And Window Address

`HeroLogos` is a row of logos with a short line above. Use SVGs with `currentColor` so they follow the theme. `HeroMedia` takes `url` to show an address in the window bar.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/hero/examples/trusted.tsx`

## Accessibility

- The hero is a `section`, and the title is a real `h1` by default. Use `as="h2"` when the page already has an `h1`.
- Backgrounds are decoration, so they are hidden from screen readers and ignore the pointer.
- Buttons and links have a visible focus ring.
- `HeroForm` has a hidden label, links its error with `aria-describedby`, announces it with `role="alert"` and announces success with `role="status"`.
- `HeroAvatars` is a list, and each circle has the full name for screen readers.
- `HeroStats` is a description list, so each number is read together with its label.
- The window dots on `HeroMedia` and the icons are hidden from screen readers.
- Under `prefers-reduced-motion`, the entrance animation, the pulsing dot and the press movement are turned off.

## Props

### Hero

It also accepts the normal `section` props.

| Prop        | Type                               | Default    | Description                                                         |
| ----------- | ---------------------------------- | ---------- | ------------------------------------------------------------------- |
| `layout`    | `"center" \| "left" \| "split"`    | `"center"` | How the parts are placed                                            |
| `size`      | `"sm" \| "md" \| "lg"`             | `"md"`     | Space above and below                                               |
| `animate`   | `boolean`                          | `false`    | Fade the parts in one after another                                 |
| `className` | `string`                           | None          | Classes for the section                                             |

### Parts

| Part               | Props                                           | What it does                                                           |
| ------------------ | ----------------------------------------------- | ---------------------------------------------------------------------- |
| `HeroBackground`   | `variant`: `"grid" \| "dots" \| "glow" \| "aurora" \| "spotlight" \| "rings"` | Decoration behind the content. Place it first inside `Hero`        |
| `HeroContent`      | `div` props                                     | Groups the text parts and aligns them for the layout                   |
| `HeroBadge`        | `dot`, `asChild`                                | A small pill above the title, optionally a link                        |
| `HeroTitle`        | `as`: `"h1" \| "h2" \| "div"`                   | The headline. Default `h1`. A `div` is a heading for demos             |
| `HeroHighlight`    | `span` props                                    | Gradient text inside the title                                         |
| `HeroDescription`  | `p` props                                       | The supporting text                                                    |
| `HeroActions`      | `div` props                                     | A row for the buttons                                                  |
| `HeroButton`       | `variant`, `size`, `href`, `asChild`            | A button or a link. Variants `primary`, `secondary`, `outline`         |
| `HeroStats`        | `items`: `{ value, label }[]`                   | A row of numbers with labels                                           |
| `HeroMedia`        | `chrome`, `url`                                        | A framed area for a screenshot, video or preview                       |
| `HeroForm`         | `onSubmit(email)`, `buttonLabel`, `successMessage`, `placeholder`, `note` | An email field with a button and built-in checks |
| `HeroAvatars`      | `people`: `string[]`                            | Overlapping initials with a line of text as children |
| `HeroLogos`        | `label`                                         | A row of logos. Each child is one logo               |
| `HeroArrow`, `HeroPlay` | `className`                                | Small icons for buttons                                                |

`heroVariants` and `heroButtonVariants` are also exported, so you can reuse the styles.

## Upgrading

The file is now `hero.tsx` and holds one reusable `Hero` made of parts. Before, the page had five separate full pages with their own header, logo and menu, and the code was only for copying.

- The fake "stacker" brand, the page header with its mobile menu and the background images are gone. Use the Navigation Header section for the menu.
- Every colour now comes from your theme, so dark mode works without extra classes.
- The heading is a real `h1` by default.
- The language-logo demo is removed. The component needs only `class-variance-authority` and uses only inline SVG.
- The registry name `hero` is unchanged, so `add hero.json` still works, but the installed file is different.

---

**Component Path:** `hero/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
