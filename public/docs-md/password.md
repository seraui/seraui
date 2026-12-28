# Shadcn Password Input 

A password field with a show / hide button and a Caps Lock warning. Turn on `showStrength` for a strength meter and a requirements checklist that update as you type. It follows your theme in light and dark mode.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/password-view.tsx`

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/examples/strongPassword.tsx`

### Sizes

`sm`, `default` and `lg`.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/examples/sizes.tsx`

### Confirm Password

Use `getPasswordStrength()` and a second field to build a change-password form. The button stays off until the password is strong enough and both fields match.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/examples/confirm.tsx`

### Custom Rules

Pass your own `rules`, for example for passphrases.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/examples/custom-rules.tsx`

### Error and Disabled

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/password/examples/states.tsx`

## API Reference

### PasswordInput

Extends the `input` element props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showStrength` | `boolean` | `false` | Show the strength meter and checklist |
| `rules` | `PasswordRule[]` | `defaultPasswordRules` | Requirements for the meter |
| `capsLockWarning` | `boolean` | `true` | Warn when Caps Lock is on |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` | Field size |
| `aria-invalid` | `boolean` | - | Red error border |
| `wrapperClassName` | `string` | - | Classes for the outer wrapper |

### PasswordRule

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique key |
| `label` | `string` | Text in the checklist |
| `test` | `(value: string) => boolean` | Returns true when the rule is met |

Also exported: `PasswordStrength` (the meter on its own), `getPasswordStrength(value, rules)` (returns a 0–4 `score` and a `label`), and `defaultPasswordRules`.

## Accessibility

- The show / hide button is named "Show password" or "Hide password" and reports its pressed state.
- The strength level and Caps Lock warning are linked to the field and announced to screen readers; each rule says whether it is met.
- Always pair the field with a visible `label`.

---

**Component Path:** `password/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
