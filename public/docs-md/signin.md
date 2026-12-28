# Shadcn Sign Up Form 

A sign-up form with three fields, name, email and password, and floating labels. The password has a show button and a strength bar. It can show all three fields together or one at a time with a progress bar, and it has three looks: card, brutalist and minimal. It checks its fields, shows a spinner while creating the account, and follows your theme in light and dark mode. It works with the keyboard and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/signin/signin-view.tsx`

Try it: press Create account with empty fields to see the messages. Type a password to watch the strength bar. Use the email `taken@example.com` to see the error after the spinner.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/signin/examples/steps.tsx`

## Brutalist

`variant="brutalist"` has hard borders and an offset shadow.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/signin/examples/brutalist.tsx`

## Minimal

`variant="minimal"` has no card, only underlined fields, so it fits into your own layout. An empty `signinHref` hides the sign-in line, and `showStrength={false}` hides the strength bar.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/signin/examples/minimal.tsx`

## Error And Loading

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/signin/examples/states.tsx`

## Accessibility

- Every input has a label. A wrong field gets `aria-invalid`, and its message is linked with `aria-describedby`.
- In the step-by-step flow, fields that are not on screen can not be reached by keyboard. Focus moves to the field of each new step.
- The password strength text is announced politely as it changes. The coloured bar is decoration only, so the rating is never given by colour alone.
- The failed sign-up message uses `role="alert"`.
- The show-password button has a label and `aria-pressed`.
- Inputs use `autocomplete` values (`name`, `email`, `new-password`), so browsers and password managers can suggest and save them.
- Under `prefers-reduced-motion`, steps, labels and the strength bar do not animate, and the spinner pulses instead of spinning.

## Props

### SignUpForm

| Prop                | Type                                       | Default                   | Description                                                      |
| ------------------- | ------------------------------------------ | ------------------------- | ---------------------------------------------------------------- |
| `onSubmit`          | `(values: SignUpValues) => void \| Promise` | None                       | Called with `name`, `email` and `password` when all pass the checks |
| `flow`              | `"single" \| "steps"`                     | `"single"`                | All fields together, or one at a time                            |
| `variant`           | `"default" \| "brutalist" \| "minimal"`  | `"default"`               | Look of the form                                                 |
| `title`             | `ReactNode`                                | `"Create your account"`   | Heading                                                          |
| `description`       | `ReactNode`                                | `"It only takes a minute."` | Text under the heading. `null` hides it                        |
| `submitLabel`       | `string`                                   | `"Create account"`        | Text of the main button on the last step                         |
| `minPasswordLength` | `number`                                   | `8`                       | Shortest password allowed                                        |
| `showStrength`      | `boolean`                                  | `true`                    | Strength bar under the password                                  |
| `terms`             | `ReactNode`                                | None                         | Small print under the button                                     |
| `signinHref`        | `string`                                   | `"#"`                     | Link of "Sign in". Empty hides the line                          |
| `loading`           | `boolean`                                  | automatic                 | Spinner and disabled form                                        |
| `error`             | `ReactNode`                                | None                         | Message for a failed sign-up                                     |
| `className`         | `string`                                   | None                         | Classes for the outer element                                    |

## Upgrading

The four old demos (`Signin1` to `Signin4`) are replaced by this one component. The old multi-step demo was already a sign-up flow, so it is now `flow="steps"`, and the brutalist demo became `variant="brutalist"`. The glitch demo and the mouse-tracking grid demo are gone: the glitch demo needed embedded custom CSS that would not install with the component, and the grid effect was background decoration, not part of the form. Inputs use theme colors, so they follow your light and dark theme.

---

**Component Path:** `signin/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
