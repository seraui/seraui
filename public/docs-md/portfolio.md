# Shadcn Portfolio Showcase 

A hero section for a portfolio. Pass your name, role, skills, links and buttons as props, and pick a layout: `split` puts the text next to a slot for a card, image or stats, and `centered` stacks an avatar above the text. It fades in on load and follows your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/portfolio/portfolio-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/portfolio/examples/with-code-card.tsx`

### Centered

An avatar above centered text. Without an image it shows your initials; give `avatar.src` to use a photo (it falls back to initials if the image fails to load).

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/portfolio/examples/centered.tsx`

### Minimal

Just a headline, a sentence and one button, with `animate={false}`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/portfolio/examples/minimal.tsx`

## API Reference

### PortfolioHero

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | - | Your name (also used for the default headline and labels) |
| `role` | `string` | - | Job title under the headline |
| `headline` | `React.ReactNode` | `Hi, I'm {name}` | Replaces the default heading |
| `description` | `React.ReactNode` | - | A short intro |
| `badge` | `React.ReactNode` | - | Small pill above the headline |
| `tags` | `string[]` | `[]` | Skill or interest chips |
| `avatar` | `{ src?, alt?, initials? }` | - | Photo or initials (centered layout) |
| `socials` | `{ label, href, icon }[]` | `[]` | Icon links; `icon` is `'github'`, `'linkedin'`, `'x'`, `'mail'` or your own icon |
| `primaryAction` | `{ label, href }` | - | Main button |
| `secondaryAction` | `{ label, href }` | - | Quiet second button |
| `layout` | `'split' \| 'centered'` | `'split'` | Layout |
| `aside` | `React.ReactNode` | - | Content on the other side in the split layout |
| `animate` | `boolean` | `true` | Fade the content in on load |
| `headingAs` | `'h1' \\| 'h2' \\| 'h3' \\| 'div'` | `'h1'` | Element for the headline; use `'h1'` when it is the page's main heading |
| `className` | `string` | - | Additional CSS classes |

## Accessibility

- The section is labeled with your name, the title is a real `h1`, and the skill chips and social links are lists.
- Each social link has a name such as "GitHub", since it shows only an icon.
- The fade-in is turned off for users who prefer reduced motion.
- On the split layout the heading comes first, so screen readers read your name before the side card.

---

**Component Path:** `portfolio/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
