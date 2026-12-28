# Shadcn Navigation Header 

The bar at the top of a site. It is built from small parts that you place in any order: a brand, links, dropdown lists, a search field, a theme switch, buttons and a menu button. When the bar becomes narrow, the links hide and a menu button opens a panel under the bar. It has four styles (default, glass, floating and transparent), can stay at the top while the page scrolls (and hide when you scroll down), follows your theme, works fully with the keyboard, needs only class-variance-authority, and the movement stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/navbar-view.tsx`

Resize the window under about 600px to see the mobile menu. The theme button switches this whole site.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/floating.tsx`

## Glass

`variant="glass"` blurs what is behind the bar. It looks best over an image or a colour. Here `barClassName` sets a see-through white bar with a stronger blur, and the link colours are set with classes, because the bar sits on a bright background. The yellow and blue shapes pass behind the bar so you can see the blur.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/glass.tsx`

## App Bar

For a dashboard, use `NavbarSpacer` to push the tools to the right: `NavbarSearch`, `NavbarThemeToggle`, a notifications dropdown with a badge, and an account menu. You can place any element inside `NavbarContent`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/app.tsx`

## Slide-out Drawer

`` slides a panel in from the side over the page, with a dark layer behind it. It locks the page scroll, keeps keyboard focus inside the panel, closes on Escape or a click on the layer, and returns focus to the menu button. Use `side="left"` for the other side. This demo also shows `variant="underline"` links, `NavbarSearch` (press `/` to focus it) and `NavbarThemeToggle`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/drawer.tsx`

## Centered Brand And Hover Menus

Place the brand between two groups. `NavbarDropdown` with `hover` opens when the mouse is over it, and still works with click and keyboard.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/centered.tsx`

## Icon Pill

A small floating bar of icons. The name of a link shows for the current one, and on hover or focus.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/navbar/examples/icons.tsx`

## Accessibility

- The bar is a `header` and the links are in a `nav` with a label (change it with `aria-label`).
- The current page link has `aria-current="page"`.
- The drawer is a modal dialog: focus moves into it, Tab stays inside, and it returns to the menu button when it closes.
- `NavbarIconButton` needs an `aria-label`, and the theme button names the mode it will switch to.
- `NavbarSearch` is a `search` landmark with a hidden label.
- The menu button has a label that changes with its state, `aria-expanded` and `aria-controls`.
- The closed mobile menu and the closed dropdown are inert, so keyboard focus cannot reach hidden links.
- The dropdown button has `aria-expanded`. Escape closes it and returns focus to the button.
- Every control has a visible focus ring.
- Under `prefers-reduced-motion`, the menu, the dropdown and the menu icon do not animate.

## Props

### Navbar

It also accepts the normal `header` props.

| Prop           | Type                                                    | Default     | Description                                      |
| -------------- | ------------------------------------------------------- | ----------- | ------------------------------------------------ |
| `variant`      | `"default" \| "glass" \| "floating" \| "transparent"`   | `"default"` | Look of the bar                                  |
| `sticky`       | `boolean`                                               | `false`     | Stay at the top while the page scrolls           |
| `hideOnScroll` | `boolean`                                               | `false`     | With `sticky`: slide away when scrolling down, return when scrolling up |
| `open`         | `boolean`                                               | None           | Controlled state of the mobile menu              |
| `onOpenChange` | `(open: boolean) => void`                               | None           | Called when the mobile menu opens or closes      |
| `className`    | `string`                                                | None           | Classes for the header                           |
| `barClassName` | `string`                                                | None           | Classes for the bar itself, such as its colour or border |

With `transparent`, the bar has no background at the top of the page, and gets one after the page scrolls.

### Parts

| Part                  | Props                                  | What it does                                                         |
| --------------------- | -------------------------------------- | -------------------------------------------------------------------- |
| `NavbarContent`       | `div` props                            | The row with a maximum width. Put the parts in it                    |
| `NavbarBrand`         | `asChild`, `a` props                   | The logo and name, as a link                                         |
| `NavbarNav`           | `aria-label`, `nav` props              | The links, shown on wide bars                                        |
| `NavbarLink`          | `active`, `variant`: `pill` \| `underline`, `asChild` | One link                                                  |
| `NavbarDropdown`      | `label`, `align`, `chevron`, `hover`, `triggerClassName`, `panelClassName` | A button that opens a list    |
| `NavbarDropdownItem`  | `icon`, `description`, `asChild`       | One item of the list                                                 |
| `NavbarDropdownLabel`, `NavbarDropdownSeparator` | `div` props         | A heading and a divider inside a list                                |
| `NavbarIconButton`    | `aria-label` (required), `badge`       | A square icon button, with an optional count badge                   |
| `NavbarThemeToggle`   | `onToggle(dark)`                       | Switches light and dark by the `dark` class on `html`                |
| `NavbarSearch`        | `onSearch(query)`, `placeholder`, `shortcut` | A search field, hidden on narrow bars. `/` focuses it           |
| `NavbarActions`       | `div` props                            | Buttons on the right, shown on wide bars                             |
| `NavbarButton`        | `variant`: `primary`, `ghost`, `outline`, `asChild` | A link that looks like a button                         |
| `NavbarSpacer`        | `div` props                            | Pushes the next parts to the right                                   |
| `NavbarToggle`        | `button` props                         | The menu button, shown on narrow bars                                |
| `NavbarMobileMenu`    | `mode`: `drop` \| `drawer`, `side`, `title` | The menu for narrow bars: under the bar, or a side drawer       |

`navbarVariants` and `navbarButtonVariants` are also exported.

## Upgrading

The file is now `navbar.tsx` and holds one reusable `Navbar` made of parts. Before, the page had nine separate headers, each a full copy to paste.

- Removed: `framer-motion`, `lucide-react` and `next-themes`. The component only needs class-variance-authority and uses inline SVG.
- Dark mode now comes from your theme. `NavbarThemeToggle` switches the `dark` class and saves the choice under the key `theme`, so it works with `next-themes` too. Use `onToggle` to tell another theme library.
- Kept as parts: the theme toggle, search, the avatar and notification menus, the slide-out drawer, the underline links, the centered brand and the icon menu.
- The nine separate copies are replaced by the parts and the demos above. The old "Premium" and "Advanced" headers are the app bar and the centered demos.
- The mobile menu now opens under the bar and uses `aria-expanded`, and closed links cannot be reached with the keyboard.
- The registry name `navbar` is unchanged, so `add navbar.json` still works, but the installed file is different.

---

**Component Path:** `navbar/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
