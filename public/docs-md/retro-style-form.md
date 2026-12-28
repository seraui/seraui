# Shadcn Retro Form 

A form with the retro look: a bright frame, thick black borders and a hard shadow. You describe it with a list of fields, and it draws the labels, inputs, validation and the submit button. Fields can be text, email, password (with a show button), phone, date, number, select or text area, and can have icons, hints and section titles. Errors appear when someone leaves a field and when they submit, and the first wrong field gets focus. The submit can be async: the button shows it is busy, then the form shows a success message or the error. It follows your theme, has no dependencies, and no longer needs an icon library.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-form/retro-style-form-view.tsx`

Try it: leave the fields empty and press the button, or type two different passwords.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-form/examples/profile.tsx`

## Async Submit

While `onSubmit` runs, the button is disabled and says "Sending...". When it finishes, the form shows `successMessage`. In this example, any password other than `retro123` makes it throw, so you can see the error.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/retro-style-form/examples/login.tsx`

## Accessibility

- Every field has a real `label` linked to it, and required fields are marked with `*` and `required`.
- Error messages are linked with `aria-describedby` and announced with `role="alert"`, and the field gets `aria-invalid`.
- After a failed submit, focus moves to the first wrong field and a summary is announced.
- The success message is a `status`, so screen readers announce it without moving focus.
- The password button has a label and `aria-pressed`. Icons in the boxes are decoration and are hidden from screen readers.
- The form uses `noValidate`, so the messages look the same in every browser.

## Props

### RetroForm

It also accepts the normal `form` props, except `onSubmit`.

| Prop             | Type                                   | Default    | Description                                      |
| ---------------- | -------------------------------------- | ---------- | ------------------------------------------------ |
| `fields`         | `FieldConfig[]`                        | None          | The fields to show                               |
| `onSubmit`       | `(values) => void \| Promise`    | None          | Called with the values when all fields are valid |
| `title`          | `ReactNode`                            | None          | Heading of the form                              |
| `description`    | `ReactNode`                            | None          | Text under the heading                           |
| `submitLabel`    | `string`                               | `"Submit"` | Text of the button                               |
| `successMessage` | `string`                               | None          | Message shown after a successful submit          |
| `defaultValues`  | `Record`               | None          | Starting values by field name                    |
| `accent`         | `keyof typeof retroFormAccents`        | `"green"`  | Colour of the frame, icon boxes and button       |
| `className`      | `string`                               | None          | Classes for the frame, such as the width         |

### FieldConfig

| Field            | Type                                 | Description                                           |
| ---------------- | ------------------------------------ | ----------------------------------------------------- |
| `name`           | `string`                             | Key of the value                                      |
| `label`          | `string`                             | Label of the field                                    |
| `type`           | `FieldType`                          | `text` (default), `email`, `password`, `tel`, `date`, `number`, `select` or `textarea` |
| `placeholder`    | `string`                             | Placeholder text                                      |
| `required`       | `boolean`                            | The field must not be empty                           |
| `hint`           | `string`                             | Small text under the field                            |
| `options`        | `{ value: string; label: string }[]` | Options of a `select`                                 |
| `icon`           | `ReactNode`                          | An icon shown in a box before the field               |
| `section`        | `string`                             | Starts a group with this title                        |
| `minLength`      | `number`                             | Least number of characters                            |
| `pattern`        | `RegExp`                             | The value must match it                               |
| `patternMessage` | `string`                             | Message when `pattern` does not match                 |
| `matches`        | `string`                             | Name of a field that must have the same value         |
| `autoComplete`   | `string`                             | The `autocomplete` value, such as `"email"`           |

`retroFormAccents` is also exported, with the colour of each preset.

## Upgrading

The file is now `retro-style-form.tsx` (was `RetroForm.tsx`). `RetroForm` is still the default export.

- `subtitle` is now `description`, and `buttonText` is now `submitLabel`.
- The `formType` prop (register, profile, login) is gone. The form is built only from your `fields`. The old ready-made field lists now live in the demo and examples.
- The built-in OTP button (`showOTP`) is gone. Add your own step after `onSubmit`.
- `icon` now takes an element, such as an SVG, not an icon name. The `lucide-react` import is removed, so the component has no dependencies.
- Validation rules now live on each field, and `onSubmit` can be async and show its error.
- The demo no longer uses a full-screen gradient page.

---

**Component Path:** `retro-style-form/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
