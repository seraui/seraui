# Animation Improvement Plans

Self-contained implementation plans produced by `/improve-animations`.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Promote Variant B (Tactile Machined) hero actions & remove prototype](./001-hero-actions-tactile-machined.md) | HIGH | DONE |
| 002 | [Redesign the page sections block and remove its inner scroll](./002-page-sections-redesign.md) | HIGH | SUPERSEDED |
| 003 | [Animate the page sections tabs and fix press feedback](./003-page-sections-motion.md) | HIGH | SUPERSEDED |

## Recommended execution order

1. `001-hero-actions-tactile-machined.md` — no dependencies.
2. `002-page-sections-redesign.md` — no dependencies.
3. `003-page-sections-motion.md` — after 002.

## Dependencies

003 edits the markup that 002 creates.
