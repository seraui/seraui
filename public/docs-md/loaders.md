# Shadcn Loading Spinners 

A set of 47 loading spinners made with CSS and SVG, in five sizes and any colour, and a `LoadingOverlay` that covers a card while it loads. You use them as one React component, ``, instead of pasting a piece of HTML. A spinner is a status message for screen readers, and its movement is replaced by a slow fade when the user asks for reduced motion. It follows your theme, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/loaders/loaders-view.tsx`

Pick a size above the cards. "Copy code" copies the line to paste into your project.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/loaders/examples/button.tsx`

## Loading Overlay

`LoadingOverlay` covers its children with a soft layer, a spinner and a text. While `loading` is true, the content below is faded and cannot be used by mouse or keyboard (it is `inert`), and the box is marked `aria-busy`. The text is read by screen readers.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/loaders/examples/overlay.tsx`

## Sizes and Colours

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/loaders/examples/sizes.tsx`

## Accessibility

- A spinner is a `status` with a hidden text label, such as "Loading", so a screen reader announces it. The drawing is hidden from screen readers. Give a label that says what is loading, or `""` when nearby text already says it.
- Under `prefers-reduced-motion` the spinning, bouncing and sliding stop and the spinner fades slowly instead, so there is still a sign that something loads.
- `LoadingOverlay` makes the content `inert` and sets `aria-busy`, so nobody can use a form that is being saved. Its message is a status.
- For a long wait, show a text under the spinner. A moving picture alone does not say how long it will take.
- The gallery's size buttons are a radio group, the copy buttons say which spinner they copy, and everything has a visible focus ring.

## Props

### Spinner

It also accepts the normal `span` props.

| Prop      | Type                                              | Default     | Description                                          |
| --------- | ------------------------------------------------- | ----------- | ---------------------------------------------------- |
| `variant` | `SpinnerName`                                     | `"spin"`    | The look. See the list above                         |
| `size`    | `"xs"`, `"sm"`, `"md"`, `"lg"` or `"xl"`          | `"md"`      | 12, 16, 24, 40 or 56 pixels                          |
| `label`   | `string`                                          | "Loading"   | Text for screen readers. Use `""` to hide it         |

### LoadingOverlay

It also accepts the normal `div` props.

| Prop      | Type            | Default     | Description                                          |
| --------- | --------------- | ----------- | ---------------------------------------------------- |
| `loading` | `boolean`       | None           | Show the overlay. Required                           |
| `variant` | `SpinnerName`   | `"spin"`    | Spinner in the overlay                               |
| `size`    | `SpinnerSize`   | `"lg"`      | Size of that spinner                                 |
| `label`   | `string`        | "Loading"   | Text under the spinner, also read by screen readers  |

`spinnerVariants` and `spinnerNames` are also exported.

## Upgrading

The file is now `loaders.tsx` and holds a real `Spinner` component. Before, the page was a gallery of 46 pieces of HTML to copy, written as text and put on the page as raw HTML.

- Removed: the 46 HTML snippets. They were strings, not components, used `class` instead of React's `className`, had a fixed orange colour, and gave screen readers nothing. The best of them are now 47 variants with consistent sizes. Every spinner of the old page has a version here.
- New: one `Spinner` component with `variant`, `size` and `label`, a `LoadingOverlay`, reduced motion support, and colour from the text colour.
- Colours now come from your theme, so dark mode works without extra classes.
- The registry name `loaders` is unchanged, so `add loaders.json` still works, but the installed file is different, and it now needs `class-variance-authority`.

---

**Component Path:** `loaders/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
