# Shadcn SVG Icon Library 

More than 100 icons that you use as one React component, ``. The icons are drawn inside the file, so they work offline and need no icon package and no outside service. Use `IconLibrary` to browse them: search by name, change the size and stroke, and press an icon to copy it as SVG, as a JSX line, or as its name.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/svg-icons/svg-icons-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/svg-icons/examples/compact.tsx`

## In Buttons

Icons next to text are decoration, so they are hidden from screen readers. An icon on its own needs a name: give the button an `aria-label`, or pass `title` to the icon.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/svg-icons/examples/buttons.tsx`

## Helpers

```tsx

iconNames.length; // 102
iconToSvg("heart", { size: 20, strokeWidth: 1.5 }); // "..."
```

To add your own icon, add a line to `iconData` with its name and a list of path strings drawn on a 24 by 24 grid.

## Accessibility

- Each icon is a button with the name "Copy heart", so it works with a keyboard and touch. Copying is announced as a status message.
- An icon is hidden from screen readers by default (`aria-hidden`). With `title` it becomes an image with that text.
- The search box, sliders and format buttons have labels, and the format buttons use `aria-pressed`.
- The hover lift is switched off when the user prefers reduced motion.

## Props

### Icon

| Prop | Type | Default | Description |
|---|---|---|---|
| name | IconName | None | Which icon to draw. |
| size | number | 24 | Width and height in pixels. |
| strokeWidth | number | 2 | Thickness of the line. |
| title | string | None | A text for screen readers. Without it the icon is hidden from them. |
| className | string | None | Classes, for example a text colour. |

### IconLibrary

| Prop | Type | Default | Description |
|---|---|---|---|
| names | IconName[] | all icons | Show only these icons. |
| defaultSize | number | 24 | The first icon size. |
| defaultStrokeWidth | number | 2 | The first stroke width. |
| defaultFormat | "svg", "jsx" or "name" | "svg" | What a press on an icon copies. |
| searchable | boolean | true | Show the search box. |
| showControls | boolean | true | Show the size, stroke and copy-format controls. |

## Upgrading

- The page no longer loads icons from an outside service. That service (`svg-fetch0.vercel.app`) is gone, so the old page could only show an error. The icons are now inside the file.
- The component no longer writes to the site's theme or `localStorage`, and it no longer rewrites and inserts SVG text from the network.
- The old file was `svg.tsx` with the `Svgicons` component. It is now `svg-icons.tsx` with `Icon` and `IconLibrary`.
- Search is now instant and works offline. The page buttons are gone because all icons fit on one page.
- Icons are outline icons on a 24 grid. The old library had thousands of mixed brand logos, which are not included.

---

**Component Path:** `svg-icons/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
