# 0001: Component Motion & Portability Standards

- **Status**: Accepted
- **Date**: 2026-12-13

## Context

Sera UI ships 100 copy-paste React + Tailwind v4 components from `src/app/docs/<name>/`. Because components are copied into arbitrary consumer projects and used across desktop and touch devices, inconsistent easing, layout-thrashing animations, missing `prefers-reduced-motion` handling, sticky touch hovers, or undeclared dependencies directly affect downstream apps.

## Decision

All registry components follow these conventions:

1. **Easing & duration**:
   - Enter/exit and press feedback: `cubic-bezier(0.23, 1, 0.32, 1)` (strong ease-out); avoid `ease-in` on UI.
   - On-screen movement/morphing: `cubic-bezier(0.77, 0, 0.175, 1)` (strong ease-in-out).
   - UI transitions stay under `300ms` (typically `150ms`–`250ms`), with modals, drawers, sheets, and toasts allowed up to `400ms`–`500ms`.
2. **Physicality & press feedback**:
   - Never animate from `scale(0)`; use `scale(0.9)`–`scale(0.97)` paired with `opacity: 0`.
   - Interactive triggers provide subtle `:active` feedback (`scale(0.97)`–`scale(0.98)` at `150ms`) neutralized under `prefers-reduced-motion`.
3. **Performance & interruptibility**:
   - Animate composite-only properties (`transform`, `opacity`) where possible; avoid `transition: all`.
   - Use CSS transitions, `@starting-style`, or `motion/react` springs for reversible UI so mid-flight interactions retarget cleanly.
4. **Accessibility & touch**:
   - Respect `prefers-reduced-motion: reduce` by removing spatial movement while preserving opacity/color transitions that aid comprehension.
   - Gate hover-only motion on `[@media(hover:hover)]` so touch taps do not leave sticky hover states.
5. **Portability**:
   - Every external npm package and `@/components/ui/*` import in shipped component files is declared in `registry.meta.json`.
   - Components use `"use client"` when interactive and avoid render-time `window`/`document` access.
