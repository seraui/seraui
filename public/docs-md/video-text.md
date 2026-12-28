# Shadcn Video Text 

Text that plays a video through its letters. The letters are cut out with the CSS `clip-path` property, so the video stays a real video and the text uses your page fonts. The text is fitted to the component's own box, so it looks the same in a narrow card or a full-width hero. Without a video, or if the video fails to load, the letters show a theme gradient instead of disappearing.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-text/video-text-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-text/examples/two-lines.tsx`

### Gradient Fallback

Leave out `src` to fill the letters with your theme's primary color.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/video-text/examples/gradient.tsx`

## API Reference

### VideoText

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | - | The text. Use `\n` for line breaks |
| `src` | `string` | - | Video or `.gif` URL. Without it a theme gradient is used |
| `sources` | `{ src: string; type: string }[]` | `[]` | Extra sources, such as webm next to mp4 |
| `poster` | `string` | - | Image clipped into the letters while the video loads. Without it the letters show as plain soft text |
| `fontSize` | `number` | fitted | Fixed size in px. By default the text is fitted to the box |
| `fontWeight` | `number \| string` | `800` | Font weight |
| `fontFamily` | `string` | system sans | Font family. Any font loaded on the page works, because the clip lives in the page |
| `letterSpacing` | `number` | `0` | Letter spacing in em |
| `uppercase` | `boolean` | `false` | Turns the text to upper case |
| `padding` | `number` | `8` | Space kept around the text, in px, when fitting |
| `autoPlay` | `boolean` | `true` | Start the video on its own |
| `muted` | `boolean` | `true` | Mute the video. Browsers only autoplay muted video |
| `loop` | `boolean` | `true` | Loop the video |
| `preload` | `'auto' \| 'metadata' \| 'none'` | `'auto'` | Video preload hint |
| `as` | `ElementType` | `'div'` | Element to render |
| `onVideoLoad` | `() => void` | - | Called when the first frame is ready |
| `onVideoError` | `(event: Event) => void` | - | Called when the video fails. The gradient shows instead |
| `className` | `string` | - | Classes for the box, for example `h-64` |

## Accessibility

- The component is an `img` with the text as its accessible name. The video itself is hidden from screen readers and is not focusable.
- The video starts paused for people who prefer reduced motion.
- The video is muted, so it works with browser autoplay rules. Keep the video free of important content, since the text is the message.
- Fonts inside the mask can't use web fonts that are not loaded. Pick a font already on the page, and keep the weight high so the video stays visible.

---

**Component Path:** `video-text/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
