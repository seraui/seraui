# Shadcn Falling Glitch 

A background of small characters that fall down the screen and keep changing colour and shape, drawn on a canvas. Put your own content on top of it. You choose the colours, the characters, the size, the speed, and how much glitching there is. The background can be solid or see-through, and the edges can fade out. It stops when it is scrolled out of view or the tab is hidden, shows a still picture when the visitor asks for reduced motion, keeps the same speed on fast and slow screens, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/falling-glitch/falling-glitch-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/falling-glitch/examples/matrix.tsx`

## See-Through And Pause

With `background={null}`, the canvas is transparent, so your page shows through, and the edge fade is off. `paused` stops the animation, so you can add a Pause button, as the example does.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/falling-glitch/examples/controls.tsx`

## Accessibility

- The canvas is decoration and is hidden from screen readers. Put real text in the children.
- Under `prefers-reduced-motion`, nothing moves, and one still picture is shown.
- Offer a way to pause with `paused` when the effect sits behind text that people need to read for a long time.
- The animation stops while the effect is off screen and while the tab is hidden, which saves battery.
- Make sure the text on top has enough contrast with every colour in `colors`. A text shadow or a dark panel behind the text helps.

## Props

### FallingGlitch

It also accepts every normal `div` prop.

| Prop              | Type             | Default                        | Description                                           |
| ----------------- | ---------------- | ------------------------------ | ----------------------------------------------------- |
| `colors`          | `string[]`       | pink, cyan, yellow, purple, blue | Colours of the characters                           |
| `characters`      | `string`         | `.:*+=#%@",`                   | Characters that are drawn                             |
| `fontSize`        | `number`         | `14`                           | Size of a character, in px                            |
| `background`      | `string \| null` | `"#080a12"`                    | Background colour. `null` is see-through              |
| `fallSpeed`       | `number`         | `0.75`                         | Speed, in px per 1/60 second                          |
| `glitchSpeed`     | `number`         | `50`                           | How often characters change, in ms                    |
| `glitchIntensity` | `number`         | `0.05`                         | Share of characters that change each time, 0 to 1     |
| `vignette`        | `boolean`        | `true`                         | Fade the edges into the background                    |
| `paused`          | `boolean`        | `false`                        | Stop the animation                                    |
| `className`       | `string`         | None                              | Classes for the box, such as its height               |

`glitchColors` is also exported, with the default colour list. Speeds can change while it runs without restarting the animation. Changing `colors`, `characters`, `fontSize` or `background` rebuilds the characters.

## Upgrading

`FallingGlitch` is now exported by name and is still the default export. The old file also exported a demo called `FallingGlitchAn`, which is now `falling-glitch-view.tsx`.

- The props were renamed: `glitchColors` is now `colors`, `backgroundColor` is now `background`, and `outerVignette` is now `vignette`. `colors` and `background` keep working the same way, and `background` can now be `null`.
- New props: `characters`, `paused`, and `className`, plus `...div` props.
- The effect used to fill the screen height with `h-screen` and imported a Google font in the demo. The demo is now a 288px tall box and uses no web font.
- It no longer runs when off screen, and it stops for reduced motion.
- Speed no longer depends on the screen's refresh rate.
- Changing a prop no longer restarts the animation, except for the ones that change the characters.
- It no longer forces a black box behind it, so `background={null}` shows your page.

---

**Component Path:** `falling-glitch/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
