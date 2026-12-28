# Shadcn Two-Step Verification 

A verification card with a row of boxes for the code, and the same row as a separate `OtpInput` you can use anywhere. Typing moves to the next box, Backspace goes back, and pasting or an autofilled text message code fills every box at once. The card verifies the code, shows a spinner and a clear error, counts down before "Resend code" works, and shows a success state. It follows your theme in light and dark mode, works with the keyboard, and has no dependencies.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/twostep/twostep-view.tsx`

Try it: type `123456` to see it accepted, or any other code to see the error. You can also paste a code. "Resend code" works after the countdown.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/twostep/examples/inputs.tsx`

## Invalid And Disabled

`invalid` makes the boxes red and marks them `aria-invalid`. Show your own message next to them. `disabled` turns the boxes off, for example while you check the code.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/twostep/examples/states.tsx`

## Verify Button, No Card

`autoSubmit={false}` shows a Verify button instead of checking the code as soon as it is complete. `variant="plain"` removes the card, `icon={null}` hides the icon, and `resendSeconds={0}` lets people ask for a new code without waiting.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/twostep/examples/manual.tsx`

## Accessibility

- The boxes are a `group` with a label, and each box is labelled "Character 2 of 6" and so on.
- The first box has `autocomplete="one-time-code"`, so phones can offer the code from a text message. The numeric keypad opens on phones for numeric codes.
- Arrow keys, Home and End move between the boxes, and Backspace on an empty box deletes the one before it. You cannot click into a box past the first empty one.
- The error uses `role="alert"`. The "checking" and "new code" messages are announced politely.
- With `mask`, the characters are hidden, so use it only where that is wanted.
- The countdown is in the Resend button, which is disabled until it ends.
- Under `prefers-reduced-motion`, the spinner pulses instead of spinning.

## Props

### TwoStepVerification

| Prop            | Type                                | Default                    | Description                                                         |
| --------------- | ----------------------------------- | -------------------------- | ------------------------------------------------------------------- |
| `onVerify`      | `(code: string) => void \| Promise` | None                          | Called with the code. Throw an `Error` to show its message          |
| `onResend`      | `() => void \| Promise`             | None                          | Called when the person asks for a new code                          |
| `destination`   | `string`                            | None                          | Where the code was sent, shown in the description                   |
| `length`        | `number`                            | `6`                        | Number of boxes                                                     |
| `type`          | `"numeric" \| "alphanumeric"`       | `"numeric"`                | Digits only, or letters and digits                                  |
| `title`         | `ReactNode`                         | `"Two-step verification"`  | Heading                                                             |
| `description`   | `ReactNode`                         | built from `destination`   | Text under the heading                                              |
| `icon`          | `ReactNode`                         | shield                     | Icon in the header. `null` hides it                                 |
| `resendSeconds` | `number`                            | `30`                       | Wait before "Resend code" works. `0` turns it off                   |
| `autoSubmit`    | `boolean`                           | `true`                     | Verify when the last box is filled. When off, a Verify button shows |
| `autoFocus`     | `boolean`                           | `true`                     | Put the cursor in the first box when the card appears               |
| `successMessage`| `ReactNode`                         | `"Your identity is confirmed."` | Text of the success state                                      |
| `variant`       | `"card" \| "plain"`                 | `"card"`                   | With or without the card around it                                  |

### OtpInput

| Prop           | Type                              | Default     | Description                                              |
| -------------- | --------------------------------- | ----------- | -------------------------------------------------------- |
| `length`       | `number`                          | `6`         | Number of boxes                                          |
| `value`        | `string`                          | None           | The code, for controlled use                             |
| `defaultValue` | `string`                          | `""`        | The code at first                                        |
| `onChange`     | `(value: string) => void`         | None           | Called on every change                                   |
| `onComplete`   | `(value: string) => void`         | None           | Called once when every box is filled                     |
| `type`         | `"numeric" \| "alphanumeric"`     | `"numeric"` | Digits only, or letters and digits in capitals           |
| `mask`         | `boolean`                         | `false`     | Hide the characters                                      |
| `groupSize`    | `number`                          | None           | A dash after every this many boxes                       |
| `size`         | `"sm" \| "default" \| "lg"`      | `"default"` | Size of the boxes                                        |
| `invalid`      | `boolean`                         | `false`     | Red boxes and `aria-invalid`                             |
| `disabled`     | `boolean`                         | `false`     | Turn the boxes off                                       |
| `autoFocus`    | `boolean`                         | `false`     | Focus the first empty box when it appears                |
| `name`         | `string`                          | None           | Adds a hidden field with the whole code, for form posts  |

## Upgrading

The old component was a fixed 5-digit card with Mac-style window dots and a logo loaded from another site. It is now `TwoStepVerification`, which is also the default export, with 6 digits by default (`length={5}` gives the old size). The window dots and the logo are gone, and the shield icon replaces them; pass your own `icon` if you want a logo. The old "Resent code" button did nothing. It now calls `onResend` after a countdown. The cursor still starts in the first box, and `autoFocus={false}` turns that off. Paste and Backspace behave as before, and typing over a filled box now replaces its character. Colours follow your theme instead of the fixed dark blue.

---

**Component Path:** `twostep/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
