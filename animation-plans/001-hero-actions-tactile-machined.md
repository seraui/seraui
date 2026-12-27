# 001 — Promote Variant B (Tactile Machined) hero actions & remove prototype

- **Status**: DONE
- **Commit**: `506eb51`
- **Severity**: HIGH
- **Category**: Easing & duration · Physicality & origin · Accessibility · Cohesion & tokens
- **Estimated scope**: 3 edits (`actions.tsx`, `entrance.tsx`, `index.tsx`), 2 deletions (`actions-prototype.tsx`, `prototype-switcher.tsx`)

## Problem

The production hero actions in `src/app/(landing)/_components/hero/actions.tsx` have three motion/craft issues:

1. **Over-long decorative sheen & clashing glow**: `BrowseButton` (`actions.tsx:20`) relies on `.hero-shine::after` (`entrance.tsx:63-69`), which runs a `750ms` diagonal sweep on hover, paired with a diffused purple shadow (`#8c52ff`) that blurs against the crisp monochrome pill.
2. **Touch hover gating is incomplete**: Both buttons use `[@media(hover:hover)]:hover:` instead of `[@media(hover:hover)_and_(pointer:fine)]:hover:`, which can fire on coarse pointers.
3. **Flat, asymmetric secondary CTA**: `CopyInstallButton` (`actions.tsx:44`) only shifts `bg-foreground/[0.06]` → `bg-foreground/10`, with no tactile lift or icon response, and `hero/index.tsx:3,44` currently mounts the throwaway `<HeroActionsPrototype />` instead of the real actions.

```tsx
/* src/app/(landing)/_components/hero/actions.tsx:12-29 — current */
const pill =
  'relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium outline-none transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:active:scale-100';

export const BrowseButton = () => (
  <Link
    href="/docs"
    className={cn(
      pill,
      'hero-shine group bg-foreground pr-5 text-background shadow-[0_1px_2px_rgb(0_0_0/0.1),inset_0_1px_0_rgb(255_255_255/0.12)] [@media(hover:hover)]:hover:shadow-[0_10px_32px_-10px_#8c52ff,inset_0_1px_0_rgb(255_255_255/0.12)]'
    )}
  >
    Browse components
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
    />
  </Link>
);
```

```css
/* src/app/(landing)/_components/hero/entrance.tsx:62-75 — current (becomes dead code) */
    /* Primary CTA: one diagonal sheen per hover. */
    .hero-shine::after {
      content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background: linear-gradient(110deg, transparent 30%, color-mix(in oklch, var(--background) 32%, transparent) 50%, transparent 70%);
      translate: -110% 0;
    }
    @media (hover: hover) {
      .hero-shine:hover::after { translate: 110% 0; transition: translate 750ms ${EASE_OUT}; }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-in, .hero-beam, .hero-halo, .hero-orb { animation: none; }
      .hero-shine::after { display: none; }
    }
```

## Target

Implement **Variant B (Tactile Machined)** cleanly in `actions.tsx` with refined motion values:

- **Shared easing curve**: `cubic-bezier(0.23,1,0.32,1)` (matches `EASE_OUT` in `src/app/(landing)/_components/hero/constants.ts:1`).
- **Hover lift**: `translateY(-1.5px)` at `200ms cubic-bezier(0.23,1,0.32,1)` — compositor-only `transform`, interruptible CSS transition (no keyframes).
- **Press feedback**: `scale(0.97)` on `:active` with faster `active:duration-[160ms]` so press feels snappier than hover travel; disabled under `prefers-reduced-motion`.
- **Primary CTA (`BrowseButton`) portal arrow**: Two `ArrowRight` icons inside a `size-7` circular well (`bg-background/14`). On hover, the well scales to `1.06`, the front arrow translates `translateX(150%)`, and the trailing arrow translates from `-150%` to `0%` over `220ms cubic-bezier(0.23,1,0.32,1)`.
- **Secondary CTA (`CopyInstallButton`)**: Frosted glass pill (`border-foreground/12 bg-background/70 backdrop-blur-md`). On hover, border sharpens to `foreground/24`, background brightens to `background/95` (dark: `zinc-900/90`), neutral elevation shadow rises, and the `CopyIcon` wrapper subtly lifts and tilts (`-translate-y-[1px] -rotate-6`). Existing `CopyIcon` internal crossfade and label blur-swap stay intact.
- **Touch & reduced motion**:
  - Every hover visual/motion uses `@media (hover: hover) and (pointer: fine)` (Tailwind: `[@media(hover:hover)_and_(pointer:fine)]:hover:`).
  - Under `prefers-reduced-motion: reduce`, all movement (`translate`, `rotate`, `scale`) is suppressed while color/shadow/border feedback remains.
- **Remove dead CSS & prototype scaffolding**:
  - Delete `.hero-shine::after` rules from `entrance.tsx`.
  - Delete `src/app/(landing)/_components/hero/actions-prototype.tsx` and `src/components/ui/prototype-switcher.tsx`.
  - Restore `src/app/(landing)/_components/hero/index.tsx` to import `{ BrowseButton, CopyInstallButton } from './actions'`.

## Repo conventions to follow

- Easing constant lives in `src/app/(landing)/_components/hero/constants.ts:1`:
  `export const EASE_OUT = 'cubic-bezier(0.23,1,0.32,1)';`
- Exemplar for reduced-motion label transitions: `src/app/(landing)/_components/shared/copy-icon.tsx:4-6`:
  ```ts
  const iconClass =
    'col-start-1 row-start-1 size-4 transition-[opacity,scale,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:blur-none';
  ```
- Keep hero button CSS in `entrance.tsx`'s `<style>` block (or Tailwind utilities directly on `actions.tsx`) — **prefer Tailwind utilities directly** in `actions.tsx` so zero extra global class names are added.

## Steps

1. **Replace `src/app/(landing)/_components/hero/actions.tsx`** with the clean Variant B implementation using Tailwind utilities and no prototype classes:

```tsx
'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCopy } from '@/hooks/use-copy';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import { CopyIcon } from '../shared/copy-icon';

const INSTALL_COMMAND = getComponentReference('hero').installCommand;

const pill =
  'relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium outline-none ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.97] active:duration-[160ms] motion-reduce:active:scale-100';

export const BrowseButton = () => (
  <Link
    href="/docs"
    className={cn(
      pill,
      'group bg-foreground pr-3.5 text-background',
      'shadow-[0_1px_2px_rgb(0_0_0/0.12),inset_0_1px_0_rgb(255_255_255/0.18)]',
      'transition-[transform,box-shadow,background-color] duration-200',
      'motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-[1.5px]',
      '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/92',
      '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.35),0_2px_6px_-1px_rgb(0_0_0/0.16),inset_0_1px_0_rgb(255_255_255/0.24)]',
      'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_26px_-8px_rgb(255_255_255/0.18),0_2px_6px_-1px_rgb(0_0_0/0.4),inset_0_1px_0_rgb(0_0_0/0.08)]'
    )}
  >
    <span>Browse components</span>
    <span
      aria-hidden="true"
      className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-background/14 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.06]"
    >
      <ArrowRight className="col-start-1 row-start-1 size-3.5 transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[150%]" />
      <ArrowRight className="col-start-1 row-start-1 size-3.5 -translate-x-[150%] transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:hidden motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0" />
    </span>
  </Link>
);

const labelClass =
  'col-start-1 row-start-1 text-center transition-[opacity,translate,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:blur-none';

export const CopyInstallButton = () => {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(INSTALL_COMMAND)}
      aria-label={`Copy install command: ${INSTALL_COMMAND}`}
      className={cn(
        pill,
        'group border border-foreground/12 bg-background/70 text-foreground backdrop-blur-md',
        'shadow-[0_1px_2px_rgb(0_0_0/0.04),inset_0_1px_0_rgb(255_255_255/0.6)] dark:shadow-[0_1px_2px_rgb(0_0_0/0.25),inset_0_1px_0_rgb(255_255_255/0.06)]',
        'transition-[transform,box-shadow,background-color,border-color] duration-200',
        'motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-[1.5px]',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/24',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background/95',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_8px_20px_-8px_rgb(0_0_0/0.14),0_2px_4px_-1px_rgb(0_0_0/0.06),inset_0_1px_0_rgb(255_255_255/0.8)]',
        'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-zinc-900/90',
        'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.1)]'
      )}
    >
      <CopyIcon
        copied={copied}
        className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-px motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:-rotate-6"
      />
      {/* Both labels share one cell, so the button keeps its width. */}
      <span aria-hidden="true" className="grid">
        <span className={cn(labelClass, copied && '-translate-y-1.5 opacity-0 blur-[3px]')}>
          Copy install command
        </span>
        <span className={cn(labelClass, !copied && 'translate-y-1.5 opacity-0 blur-[3px]')}>
          Copied to clipboard
        </span>
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};
```

2. **Remove dead `.hero-shine` CSS in `src/app/(landing)/_components/hero/entrance.tsx`**:
   - Delete lines 62–70 (the `/* Primary CTA: one diagonal sheen per hover. */` block and `.hero-shine::after` rules).
   - Change line 74 from `.hero-shine::after { display: none; }` (remove that line entirely).

3. **Restore `src/app/(landing)/_components/hero/index.tsx`**:
   - Replace `import { HeroActionsPrototype } from './actions-prototype';` with `import { BrowseButton, CopyInstallButton } from './actions';`
   - Replace `<HeroActionsPrototype />` with:
     ```tsx
     <BrowseButton />
     <CopyInstallButton />
     ```

4. **Delete throwaway prototype files**:
   - `src/app/(landing)/_components/hero/actions-prototype.tsx`
   - `src/components/ui/prototype-switcher.tsx`

## Boundaries

- Do NOT touch `NewBadge`, `Headline`, `DotField`, `FrameworkRow`, or `Collage`.
- Do NOT touch `src/app/(landing)/_components/shared/copy-icon.tsx`.
- Do NOT add new dependencies.
- If line numbers have drifted from commit `506eb51`, stop and report before editing.

## Verification

- **Mechanical**:
  - `npm run lint` — exits 0 with zero errors in hero files.
  - `grep -rn "hero-shine\|actions-prototype\|prototype-switcher" src/` — returns no matches.
- **Feel check**:
  - Run `npm run dev` and open `http://localhost:3000` in both **light** and **dark** mode.
  - Hover `Browse components`: verify the pill lifts smoothly (`-1.5px`), the shadow is neutral (no purple bleed), and the portal arrow swaps cleanly from left to right without clipping or jitter.
  - Quickly move the cursor on and off both buttons: verify transitions smoothly reverse mid-flight (no keyframe restart).
  - Click and hold both buttons: verify crisp `scale(0.97)` press response (`160ms`).
  - Click `Copy install command`: verify button width never jumps when switching to `Copied to clipboard` and back.
  - In Chrome DevTools → **Animations** panel, set playback to **10%**: verify both arrows travel at identical `220ms cubic-bezier(0.23,1,0.32,1)` curves and the well scales smoothly alongside them.
  - In DevTools → **Rendering** panel, toggle **`prefers-reduced-motion: reduce`**: verify lift, arrow slide, well scale, icon tilt, and press scale are all disabled, while color/shadow/border and copy opacity transitions still work.
- **Done when**: `actions.tsx` ships Variant B with zero dead CSS, prototype files are deleted, `npm run lint` passes, and light/dark + reduced-motion feel checks pass.
