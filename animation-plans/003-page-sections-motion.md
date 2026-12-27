# 003 — Animate the page sections tabs and fix press feedback

- **Status**: SUPERSEDED by the endless preview wall in `src/app/(landing)/_components/page-sections/`. `shared/copy-command.tsx` was deleted instead of fixed, because nothing used it after plan 002.
- **Commit**: `10db64a`, with plan 002 applied
- **Severity**: HIGH
- **Category**: Easing & duration · Interruptibility · Missed opportunities
- **Estimated scope**: 2 files, 7 small edits
- **Depends on**: plan 002

## Problem

1. **Press feedback snaps.** In Tailwind v4, `active:scale-[0.98]` sets the CSS `scale` property. `shared/copy-command.tsx:22` transitions `transform`, so the press has no easing. The tabs had the same bug before plan 002 and have no press feedback after it.

```tsx
/* copy-command.tsx:22 — current, part of the class string */
transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]
```

2. **Tab changes jump.** In `page-sections.tsx`, the highlight and the whole panel swap in one frame, with nothing linking the click to the change.

## Target

| What | Property | Duration | Easing |
| --- | --- | --- | --- |
| Tab press (`scale: 0.97`) and copy button press | `scale` | 150ms | `cubic-bezier(0.23,1,0.32,1)` |
| Tab highlight | `clip-path` | 200ms | `cubic-bezier(0.77,0,0.175,1)` |
| New panel, opacity 0 to 1 | `opacity` with `@starting-style` | 200ms | `cubic-bezier(0.23,1,0.32,1)` |

- Arrow keys, Home and End switch with no animation.
- Reduced motion: no highlight slide and no tab press scale. The panel fade stays.
- Use CSS transitions only, so a second click mid-way continues from the current position.

## Repo conventions to follow

- Curves and limits come from `docs/adr/0001-component-motion-standards.md`.
- `src/app/(landing)/_components/install/install-command.tsx` already transitions `scale` correctly.

## Steps

1. In `src/app/(landing)/_components/shared/copy-command.tsx`, replace `transition-[border-color,transform]` with `transition-[border-color,scale]`.

The other steps are all in `src/app/(landing)/_components/page-sections.tsx`.

2. Below `const [current, setCurrent] = useState(0);`, add:

```tsx
  // Only a click animates. Arrow keys switch at once.
  const [animated, setAnimated] = useState(false);
```

3. Above `const onKeyDown`, add:

```tsx
  const select = (index: number, animate: boolean) => {
    setAnimated(animate);
    setCurrent(index);
  };

```

4. In `onKeyDown`, replace `setCurrent(next)` with `select(next, false)`. On the tab button, replace `setCurrent(i)` with `select(i, true)`.

5. In the tab button's `className`, replace `transition-colors duration-150` with `transition-[color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]`, and add `motion-safe:active:scale-[0.97]`. Leave the docs link's `transition-colors` alone.

6. On the `aria-hidden` copy of the tabs, replace the `className` with:

```tsx
              className={cn(
                'pointer-events-none absolute inset-0 grid grid-cols-3 bg-zinc-900 text-sm font-medium text-white dark:bg-white dark:text-zinc-900',
                animated &&
                  'transition-[clip-path] duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none'
              )}
```

7. In the tabpanel's `cn(...)`, between the base string and `panelClassName`, add:

```tsx
                animated &&
                  'transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0',
```

## Boundaries

- Do NOT use Motion, keyframes or `layoutId`.
- Do NOT animate panel height, or add a slide, blur or scroll-in entrance.
- Do NOT touch `src/app/docs/`, or other `transition-[...transform]` uses in `src/components/site/`.
- If plan 002 is not applied, or the code does not match, STOP and report.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npm run lint` report no new errors.
- **Feel check**: run `npm run dev`, open `/#sections`, and confirm:
  - Clicking Login from Hero slides the highlight across, and each label changes color exactly at its edge.
  - Clicking quickly between tabs never makes the highlight jump or restart.
  - Arrow keys switch the highlight and panel at once.
  - Holding the mouse down on a tab or on the copy button in the AI section (`/#ai`) eases it smaller.
  - In the DevTools Animations panel at 10% speed, the new panel fades in and never shows two panels at once.
  - With `prefers-reduced-motion: reduce`, the highlight does not slide and the panel still fades.
- **Done when**: every check above passes in light and dark mode.
