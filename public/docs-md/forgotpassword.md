# Shadcn Forgot Password Form 

A password recovery flow in three parts that you can use alone or one after the other. `ForgotPasswordForm` asks for the email and then, in the same card, says to check the inbox, with a resend link that waits a few seconds. `ForgotPasswordCode` takes a code with one box per digit. `ResetPasswordForm` sets the new password with a strength bar and a checklist. Fields are checked when the user leaves them, errors are linked to the field, and focus moves to the new title when the card changes. It follows your theme, has no dependencies, and the spinner stops spinning for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/forgotpassword/forgotpassword-view.tsx`

Try an email that ends in `@fail.test` to see an error from the server.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/forgotpassword/examples/plain.tsx`

## Verification Code

`ForgotPasswordCode` has one box per digit. Typing moves to the next box, Backspace goes back, the arrow keys move between boxes, and pasting a whole code fills all of them. The first box has `autocomplete="one-time-code"`, so phones can fill it from a message. `onVerify` gets the code; throw an error to show a message and clear the boxes. `onResend` is called by the resend link, which waits for `resendSeconds`. In this demo the right code is `123456`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/forgotpassword/examples/code.tsx`

## Reset Password

`ResetPasswordForm` has a new password and a confirmation, one eye button that shows or hides both, a four-step strength bar, and a checklist of what is still missing. Only `minLength` is required to submit; the bar and list guide the user. After `onSubmit` finishes it shows a "Password updated" screen with a link to `signInHref`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/forgotpassword/examples/reset.tsx`

## Accessibility

- Every field has a visible label. Errors are shown when the user leaves the field or presses the button, are linked with `aria-describedby`, and the field is marked `aria-invalid`.
- When the card changes (email sent, password updated), focus moves to the new title, so keyboard and screen reader users are not left on a button that is gone. Titles use `role="heading"` so your page keeps its own heading order.
- Resend and sent messages are in polite status regions. The resend link is disabled while it counts down, and says how many seconds are left.
- Code boxes are a named group, and each box says "Digit 3 of 6".
- The strength bar is decoration; the strength is also written as a word, and each rule has hidden text saying "done" or "not yet", so colour is never the only signal.
- The eye button says "Show passwords" or "Hide passwords" and reports its state. Everything has a visible focus ring.
- Under `prefers-reduced-motion` the spinner pulses instead of spinning and the strength bar does not animate.

## Props

### ForgotPasswordForm

It also accepts the normal `div` props.

| Prop            | Type                                   | Default                          | Description                                           |
| --------------- | -------------------------------------- | -------------------------------- | ----------------------------------------------------- |
| `onSubmit`      | `(email) => void or Promise`           | None                                | Send the email. Throw an error to show a message      |
| `title`         | `ReactNode`                            | "Forgot your password?"          | Title of the first step                               |
| `description`   | `ReactNode`                            | A short sentence                 | Text under the title                                  |
| `icon`          | `ReactNode`, or `null` to hide         | A key                            | Icon above the title                                  |
| `submitLabel`   | `string`                               | "Send reset link"                | Text of the button                                    |
| `backHref`      | `string`                               | `"#"`                            | Link to sign in. Use an empty text to hide it         |
| `backLabel`     | `string`                               | "Back to sign in"                | Text of that link                                     |
| `resendSeconds` | `number`                               | `30`                             | Seconds before the email can be sent again            |
| `variant`       | `"card"` or `"plain"`                  | `"card"`                         | With or without the card around it                    |

### ForgotPasswordCode

| Prop            | Type                           | Default           | Description                                          |
| --------------- | ------------------------------ | ----------------- | ---------------------------------------------------- |
| `onVerify`      | `(code) => void or Promise`    | None                 | Check the code. Throw an error to show a message     |
| `onResend`      | `() => void or Promise`        | None                 | Send a new code                                      |
| `email`         | `string`                       | None                 | Shown in the text                                    |
| `length`        | `number`                       | `6`               | Number of digits                                     |
| `resendSeconds` | `number`                       | `30`              | Seconds before a new code can be asked for           |
| `variant`       | `"card"` or `"plain"`          | `"card"`          | With or without the card                             |

It also takes `title`, `icon`, `submitLabel`, `backHref` and `backLabel`, like the first form.

### ResetPasswordForm

| Prop          | Type                           | Default           | Description                                           |
| ------------- | ------------------------------ | ----------------- | ----------------------------------------------------- |
| `onSubmit`    | `(password) => void or Promise` | None                | Save the password. Throw an error to show a message   |
| `minLength`   | `number`                       | `8`               | Shortest password that can be saved                   |
| `signInHref`  | `string`                       | `"#"`             | Where the link on the done screen goes                |
| `variant`     | `"card"` or `"plain"`          | `"card"`          | With or without the card                              |

It also takes `title`, `description`, `icon` and `submitLabel`. `forgotPasswordVariants` is also exported.

## Upgrading

The file is now `forgotpassword.tsx` and holds three forms. Before, it was one form with a fixed green design that only showed a message.

- Removed: the fixed colours, the fake "sent" message without any callback, and any dependency. Colours now come from your theme, so dark mode works without extra classes.
- New: `onSubmit` with a waiting state and errors, the "check your email" step with a resend timer, the code step, the reset form with a strength bar, a plain variant, and focus handling.
- The registry name `forgotpassword` is unchanged, so `add forgotpassword.json` still works, but the installed file is different. The `ForgotPassword` default export is now `ForgotPasswordForm`, and it needs an `onSubmit` to do anything real.

---

**Component Path:** `forgotpassword/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
