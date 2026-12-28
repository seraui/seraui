# Shadcn Team Member Card 

A team section built from small parts: a header, a grid, and a member card in four styles. Each card shows a photo, name, role, an optional short text, and links to social profiles. The grid follows the width of the section, not the screen: it has two columns when narrow, three from 768px and four from 1024px of section width, and a narrow column gets the same treatment. When a photo is missing or fails to load, coloured initials are shown. It follows your theme, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/teammember/teammember-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/teammember/examples/centered.tsx`

## Overlay

`variant="overlay"` fills the card with the photo and puts the text on a dark gradient, so it stays readable on any picture. The links have a light, see-through style that works on the dark gradient.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/teammember/examples/overlay.tsx`

## Horizontal

`variant="horizontal"` is a row with a small round photo, the name, role and a short text. With `columns={2}` it makes a compact list for an about page.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/teammember/examples/horizontal.tsx`

## Accessibility

- The team is a real list: `TeamGrid` is a `ul` and each member is a `li`, so a screen reader says how many people there are.
- The name and role are always text. The photo is decoration, so it has an empty `alt`, and the initials are hidden from screen readers.
- Social links are links with a text label such as "Ada Lovelace on GitHub", and the icon is hidden from screen readers. Each person's links are a named list.
- The links are always visible, not only on hover, so touch and keyboard users can reach them. They have a visible focus ring.
- Under `prefers-reduced-motion` the photo zoom and the shadow on hover do not animate.

## Props

### TeamMember

It also accepts the normal `li` props.

| Prop      | Type                                                        | Default  | Description                                           |
| --------- | ----------------------------------------------------------- | -------- | ----------------------------------------------------- |
| `name`    | `string`                                                    | None        | The name. Required                                    |
| `role`    | `string`                                                    | None        | Job title                                             |
| `bio`     | `string`                                                    | None        | A short text about the person                         |
| `image`   | `string`                                                    | None        | Photo URL. Initials are shown without it or on error  |
| `links`   | `{ network, href, label? }[]`                               | None        | Social links. `network` is `github`, `x`, `linkedin`, `instagram` or `website` |
| `variant` | `"card"`, `"centered"`, `"overlay"` or `"horizontal"`      | `"card"` | The style of the card                                 |
| `as`      | `"h2"`, `"h3"`, `"h4"` or `"div"`                          | `"h3"`   | Element for the name                                  |

### Other parts

| Part         | Props                                              | What it does                                         |
| ------------ | -------------------------------------------------- | ---------------------------------------------------- |
| `Team`       | `section` props                                    | The section. It measures its own width               |
| `TeamHeader` | `title`, `description`, `as`: `h1`, `h2`, `h3` or `div` | Heading and text. Children go below             |
| `TeamGrid`   | `columns`: `2`, `3` or `4`                         | The list. Lays out the members by the width of the section |

`gridVariants` and `memberVariants` are also exported.

## Upgrading

The file is now `teammember.tsx` and holds one reusable `TeamMember` made of parts. Before, the page had four separate files with fixed people and long repeated markup to copy.

- Removed: the fixed people inside the files, the repeated cards written one by one, the placeholder image service for errors, and the fonts and colours fixed in the classes. You pass the people as data.
- New: four styles in one component, social links with labels, initials when a photo is missing, a list structure for screen readers, and a grid that follows its own width.
- Colours now come from your theme, so dark mode works without extra classes.
- The registry name `teammember` is unchanged, so `add teammember.json` still works, but the installed file is different. The old `teammember2`, `teammember3` and `teammember4` files are merged into this one.

---

**Component Path:** `teammember/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
