# Shadcn Login Form 

A sign-in form that checks its fields, shows a spinner while it signs in, and reports an error. It has social buttons in three layouts, a show-password button, an optional remember-me box and forgot-password link, and three looks: card, gradient header and plain. It follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/login/login-view.tsx`

Try it: leave the fields empty and press Sign in, then use any email with the password `password` to see the spinner, and any other password to see the error.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/login/examples/email.tsx`

## Gradient Header

`variant="gradient"` puts the title on a gradient. Here the social buttons are two labelled columns after the form.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/login/examples/gradient.tsx`

## Split Screen

`variant="plain"` has no card around it, so it fits inside your own layout, such as a page with a branding panel next to the form. The panel hides below the `lg` breakpoint.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/login/examples/split.tsx`

## Plain

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/login/examples/plain.tsx`

## Accessibility

- Every input has a label. A wrong field gets `aria-invalid`, and its message is linked with `aria-describedby`.
- The failed sign-in message uses `role="alert"`, so screen readers read it out.
- The show-password button has a label and `aria-pressed`. Icon-only social buttons have a label such as "Continue with Google".
- Inputs use `autocomplete` values, so password managers and browsers can fill them in.
- Under `prefers-reduced-motion`, the spinner pulses instead of spinning.

## Props

### LoginForm

| Prop              | Type                                         | Default                          | Description                                                      |
| ----------------- | -------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `onSubmit`        | `(values: LoginValues) => void \| Promise`   | None                                | Called with `email`, `password` and `remember` when both fields pass the checks |
| `onProviderClick` | `(id: string) => void`                       | None                                | Called when a social button is clicked                           |
| `variant`         | `"card" \| "gradient" \| "plain"`           | `"card"`                         | Look of the form                                                 |
| `title`           | `ReactNode`                                  | `"Welcome back"`                 | Heading                                                          |
| `description`     | `ReactNode`                                  | `"Enter your credentials..."`    | Text under the heading                                           |
| `icon`            | `ReactNode`                                  | user icon                        | Icon in the header. `null` hides it                              |
| `providers`       | `LoginProvider[]`                            | Apple, Google, X                 | Social buttons. `[]` hides them                                  |
| `providerLayout`  | `"icons" \| "grid" \| "stack"`              | `"icons"`                        | A row of icons, two labelled columns, or full-width rows         |
| `providersPosition` | `"top" \| "bottom"`                        | `"top"`                          | Social buttons before or after the form                          |
| `dividerText`     | `string`                                     | `"Or continue with"`             | Text on the divider                                              |
| `fieldIcons`      | `boolean`                                    | `false`                          | Icons inside the inputs                                          |
| `showRemember`    | `boolean`                                    | `false`                          | Remember-me checkbox                                             |
| `forgotHref`      | `string`                                     | `"#"`                            | Link of "Forgot password?". Empty hides it                       |
| `signupHref`      | `string`                                     | `"#"`                            | Link of "Sign up". Empty hides the line                          |
| `signupText`      | `ReactNode`                                  | `"Sign up"`                      | Text of that link                                                |
| `submitLabel`     | `string`                                     | `"Sign in"`                      | Text of the main button                                          |
| `loading`         | `boolean`                                    | automatic                        | Spinner and disabled form                                        |
| `error`           | `ReactNode`                                  | None                                | Message for a failed sign-in                                     |
| `className`       | `string`                                     | None                                | Classes for the outer element                                    |

### LoginProvider

| Prop    | Type        | Description                         |
| ------- | ----------- | ----------------------------------- |
| `id`    | `string`    | Passed to `onProviderClick`         |
| `label` | `string`    | Button text, and its accessible name |
| `icon`  | `ReactNode` | Icon on the button                  |

## Upgrading

The old demos `Login2` to `Login5` are now examples of this one component, so a single `LoginForm` covers all five looks. The old default export `Login` is still the default export, now the same `LoginForm`. Inputs use theme colors instead of fixed grays, so they follow your light and dark theme.

---

**Component Path:** `login/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
