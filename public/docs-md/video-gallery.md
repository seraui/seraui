# Shadcn Video Gallery 

A video gallery built from small parts: a header, a grid of video cards with search and category buttons, a player window, and a playlist with a big player. Pressing a card opens the video in a window where you can go to the next and previous video. Videos can be YouTube or Vimeo links, or your own files. The video is only loaded after the user presses play, so the page stays fast and no other site is contacted before then. The grid follows the width of the section, not the screen. It follows your theme, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-gallery/video-gallery-view.tsx`

Press a card to open the player. The pictures come from other websites; one video has no picture, so it shows a colour placeholder.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-gallery/examples/overlay.tsx`

## List

`variant="list"` shows a row for each video, with a small picture and the start of the description. It fits a narrow column, a sidebar or a news page.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-gallery/examples/list.tsx`

## Playlist

`VideoPlaylist` shows one big player with the list of videos beside it, or under it when the section is narrow. Choosing a video loads it into the player, which waits for the play button.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-gallery/examples/playlist.tsx`

## Accessibility

- Each card is one button with a label such as "Play Brand Vision, 1:05", and it says that it opens a dialog. The pictures are decoration.
- The player window is the native `dialog` element: the browser keeps keyboard focus inside, closes it with Escape, and hides the page behind it from screen readers. Focus goes back to the card that opened it.
- Previous and next buttons have labels, the left and right arrow keys also move between videos, and the position, such as "2 of 5", is announced.
- The search field has a label and a search landmark, a polite message says how many videos were found, and category buttons tell whether they are pressed.
- The video is not loaded until play is pressed, so nothing starts playing or loads a third party site by surprise.
- The playlist marks the playing video with `aria-current`. Everything has a visible focus ring.
- Under `prefers-reduced-motion` the picture zoom and the hover effects do not animate.

## Props

### VideoGalleryGrid

It also accepts the normal `div` props.

| Prop          | Type                                        | Default                    | Description                                          |
| ------------- | ------------------------------------------- | -------------------------- | ---------------------------------------------------- |
| `items`       | `VideoItem[]`                               | None                          | The videos. Required                                 |
| `variant`     | `"cards"`, `"overlay"` or `"list"`          | `"cards"`                  | The style of the cards                               |
| `columns`     | `2`, `3` or `4`                             | `3`                        | Columns by the width of the section. Not used by `list` |
| `searchable`  | `boolean`                                   | `false`                    | Show a search field                                  |
| `categories`  | `boolean`                                   | `false`                    | Show buttons made from the `category` values         |
| `searchLabel` | `string`                                    | "Search videos"            | Label of the search field                            |
| `emptyText`   | `string`                                    | "No videos match your search." | Text when nothing is found                       |
| `onOpen`      | `(item) => void`                            | None                          | Called when a video is opened                        |

### VideoItem

| Field         | Type                      | Description                                                   |
| ------------- | ------------------------- | ------------------------------------------------------------- |
| `id`          | `string`                  | Unique id. Required                                           |
| `title`       | `string`                  | The title. Required                                           |
| `src`         | `string`                  | A YouTube or Vimeo link, or a video file. Required            |
| `thumbnail`   | `string`                  | Picture. A colour placeholder is shown without it or on error |
| `description` | `string`                  | A short text                                                  |
| `category`    | `string`                  | Used by the category buttons                                  |
| `duration`    | `string`                  | Shown on the card, such as "3:24"                             |
| `details`     | `Record`  | Names and values shown beside the video                       |
| `aspectRatio` | `string`                  | Such as "16/9" (default) or "9/16"                            |

### Other parts

| Part                  | Props                                          | What it does                                                   |
| --------------------- | ---------------------------------------------- | -------------------------------------------------------------- |
| `VideoGallery`        | `section` props                                | The section. It measures its own width                         |
| `VideoGalleryHeader`  | `title`, `description`, `as`: `h1`, `h2`, `h3` or `div` | Heading and text. Children go below                  |
| `VideoCard`           | `item`, `variant`, and button props            | One card. Use it to make your own layout                       |
| `VideoPlayer`         | `item`, `autoPlay`                             | The picture with a play button. Loads the video when pressed   |
| `VideoDialog`         | `item`, `onClose`, `onPrevious`, `onNext`, `position` | The player window. Pass `null` as `item` to close       |
| `VideoPlaylist`       | `items`, `defaultId`, `label`                  | A big player with a list of videos                             |

`getSource`, `videoCardVariants` and `videoGalleryGridVariants` are also exported.

## Upgrading

The file is now `video-gallery.tsx` and holds a reusable `VideoGallery` made of parts. Before, one `VideoGallery` had its projects, categories and text fixed inside the file.

- Removed: `framer-motion` and `lucide-react`. The component has no dependencies and uses only inline SVG, CSS and the native `dialog` element.
- Removed: the fixed projects and the film details such as camera and lenses. Use `details` for any names and values you like.
- Changed: videos were loaded when the window opened, and are now loaded only when play is pressed. YouTube links use the privacy address, and a link of any common YouTube form works.
- New: three card styles, a playlist, a window with previous and next, a colour placeholder for missing pictures, and a layout that follows its own width.
- Colours now come from your theme, so dark mode works without extra classes.
- The registry name `video-gallery` is unchanged, so `add video-gallery.json` still works, but the installed file is different.

---

**Component Path:** `video-gallery/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
