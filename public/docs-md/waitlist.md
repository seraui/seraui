# Shadcn Newsletter Signup 

An email signup for a newsletter or a waiting list, in three layouts: a card, a single pill-shaped row for footers, and a large centred section for landing pages. It checks the email, shows a spinner while it sends, shows a success message with a check, and reports an error if sending fails. It can also ask for a name and consent, let people pick topics, and show a "joined already" line. It follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/waitlist/waitlist-view.tsx`

Try it: press Subscribe with an empty field to see the message. Any email shows the success state. An email that starts with `fail@` shows the error.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/waitlist/examples/hero.tsx`

## Inline

`variant="inline"` is a compact row that fits a footer or a sidebar. Set `description={null}` to hide the text under the title.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/waitlist/examples/inline.tsx`

## Name, Topics And Consent

`collectName` adds a name field, `topics` adds chips to choose from, and `consent` adds a checkbox that must be ticked before sending. `onSubmit` receives `name` and `topics` as well as the email.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/waitlist/examples/topics.tsx`

## Accessibility

- The email field has a label (`aria-label`), and a wrong value gets `aria-invalid`, with its message linked by `aria-describedby`.
- The success message uses `role="status"` and the failure message uses `role="alert"`, so screen readers read them out.
- Topic chips are buttons with `aria-pressed`, grouped in a `fieldset` with a legend.
- The hidden bot field is hidden from screen readers and skipped by the Tab key.
- The email input uses `autocomplete="email"`, so browsers can fill it in.
- Under `prefers-reduced-motion`, the success message fades in without scaling or movement and the spinner pulses instead of spinning.

## Props

### NewsletterSignup

| Prop             | Type                                       | Default                           | Description                                                      |
| ---------------- | ------------------------------------------ | --------------------------------- | ---------------------------------------------------------------- |
| `onSubmit`       | `(values: NewsletterValues) => void \| Promise` | None                          | Called with `email`, and `name` and `topics` when asked for      |
| `variant`        | `"card" \| "inline" \| "hero"`            | `"card"`                          | Layout of the form                                               |
| `title`          | `ReactNode`                                | `"Subscribe to the newsletter"`   | Heading                                                          |
| `description`    | `ReactNode`                                | `"Get the latest updates..."`     | Text under the heading. `null` hides it                          |
| `placeholder`    | `string`                                   | `"you@example.com"`               | Placeholder of the email field                                   |
| `buttonLabel`    | `string`                                   | `"Subscribe"`                     | Text of the button                                               |
| `collectName`    | `boolean`                                  | `false`                           | Ask for a name                                                   |
| `topics`         | `{ id: string; label: string }[]`          | None                                 | Topics to choose from                                            |
| `consent`        | `ReactNode`                                | None                                 | Checkbox label. When set, the box must be ticked                 |
| `socialProof`    | `{ count: string; label: string }`         | None                                 | A "joined already" line with avatar initials                     |
| `note`           | `ReactNode`                                | None                                 | Small print under the form                                       |
| `successTitle`   | `ReactNode`                                | `"You're on the list!"`           | Heading of the success message                                   |
| `successMessage` | `ReactNode`                                | `"Check your inbox..."`           | Text of the success message                                      |
| `errorMessage`   | `string`                                   | `"Something went wrong..."`       | Shown when `onSubmit` throws                                     |
| `loading`        | `boolean`                                  | automatic                         | Spinner and disabled form                                        |
| `className`      | `string`                                   | None                                 | Classes for the outer element                                    |

## Upgrading

The three old demos are now one component. The default waitlist card is `variant="card"`, the newsletter section is `variant="hero"`, and `variant="inline"` is new. The "Simple Waitlist" demo was a landing-page header with a logo, so the logo is no longer built in: put your own above the hero variant. The old demos used `framer-motion` and `lucide-react`, which are no longer needed. The avatars now show initials instead of photos loaded from another site, and colours follow your theme, so the old yellow and gray colours are gone.

---

**Component Path:** `waitlist/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
