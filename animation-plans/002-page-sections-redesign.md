# 002 — Redesign the page sections block and remove its inner scroll

- **Status**: SUPERSEDED by the endless preview wall in `src/app/(landing)/_components/page-sections/`
- **Commit**: `10db64a`
- **Severity**: HIGH
- **Category**: Layout and visual design (groundwork for plan 003)
- **Estimated scope**: 2 files (`page-sections.tsx` replaced, `shared/section.tsx` gains one prop)

## Problem

`src/app/(landing)/_components/page-sections.tsx` shows the Hero, Pricing and Login components in tabs. Measured in the browser:

1. **Trapped scroll** (`:96`). The panel is a fixed-height scroll box. At 390px wide, Pricing is 1542px tall in a 608px box. At 1440px it overflows by 35px, just enough to catch the scroll wheel.
2. **Cut-off hero background** (`:98`). The hero is 593px tall, centered in a 704px panel, so its grid starts at a hard line about 55px below the toolbar.
3. **Install command** (`:81`). On phones it is cut off before the component name. On desktop the box changes width with every tab.
4. **Plain look** (`:49-113`). A grey toolbar and nested boxes, beside a collage and Install section with much stronger type and color.

```tsx
/* page-sections.tsx:96-100 — current */
className="h-[38rem] overflow-y-auto bg-background outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:h-[44rem]"
>
  <div className="flex min-h-full items-center">
    <View />
```

## Target

- A pale lilac mat (`#dccfff`, dark mode `#251c3f`), with the live preview on a raised sheet inside it.
- Heading size `clamp(2.25rem,5vw,4rem)`, line height `0.98`, tracking `-0.045em`.
- Three equal-width pill tabs labelled "Hero", "Pricing" and "Login". The selected colors come from a second, `aria-hidden` copy of the tabs, cut down with `clip-path`. Equal widths mean the clip is plain percentages, with nothing to measure.
- The wrapping `InstallCommand`, full width on small screens and always `35rem` from `lg`.
- Panels use a minimum height (`36rem`, `46.5rem` from `lg`) and never scroll inside. Taller content grows the panel. The tabs are above it, so they do not move.
- No motion on tab change yet. Plan 003 adds it.

## Repo conventions to follow

- `#dccfff` is already the page's pale lilac: `PALE_LILAC` in `src/app/(landing)/_components/effects.tsx`. Tailwind needs the literal value in the class name.
- `src/app/(landing)/_components/install/install-command.tsx` exports `InstallCommand`, which takes `name` and `className`. Use it unchanged.
- Hover styles are gated with `[@media(hover:hover)]:hover:` (`docs/adr/0001-component-motion-standards.md`).

## Steps

1. In `src/app/(landing)/_components/shared/section.tsx`, add an optional title class.
   - In `SectionProps`, below `headerClassName?: string;`, add `titleClassName?: string;`.
   - In the `Section` parameters, below `headerClassName,`, add `titleClassName,`.
   - On the `<h2>`, replace the `className` with:

```tsx
className={cn(
  'text-balance text-3xl font-semibold tracking-tight sm:text-4xl',
  titleClassName
)}
```

2. Replace the whole of `src/app/(landing)/_components/page-sections.tsx` with:

```tsx
'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import HeroView from '@/app/docs/hero/hero-view';
import LoginView from '@/app/docs/login/login-view';
import PricingView from '@/app/docs/pricing/pricing-view';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import { InstallCommand } from './install/install-command';
import { Section } from './shared/section';

const previews = [
  {
    ...getComponentReference('hero'),
    label: 'Hero',
    View: HeroView,
    // Stretch to fill the sheet, so the grid behind the hero starts at its top edge.
    panelClassName: '[&>*]:content-center',
  },
  {
    ...getComponentReference('pricing'),
    label: 'Pricing',
    View: PricingView,
    panelClassName: 'items-center',
  },
  {
    ...getComponentReference('login'),
    label: 'Login',
    View: LoginView,
    panelClassName: 'items-center',
  },
];

/** Cuts the highlighted copy of the tabs down to one tab. All tabs have the same width. */
const clipToTab = (index: number) => {
  const tab = 100 / previews.length;
  return `inset(0 ${(previews.length - 1 - index) * tab}% 0 ${index * tab}% round 999px)`;
};

const ignoreEmptyLinks = (e: React.MouseEvent) => {
  if ((e.target as Element).closest('a[href="#"]')) e.preventDefault();
};

export const PageSections = () => {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { name, href, title } = previews[current];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = previews.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section
      id="sections"
      title="Start with whole sections"
      description="Finished, responsive and ready for your copy. Try them here, then install the one you need."
      headerClassName="max-w-3xl gap-4"
      titleClassName="text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] tracking-[-0.045em] sm:text-[clamp(2.25rem,5vw,4rem)]"
    >
      <div className="overflow-hidden rounded-3xl bg-[#dccfff] p-2 text-zinc-900 sm:p-4 dark:bg-[#251c3f] dark:text-white">
        <div className="mb-2 flex flex-col gap-2 sm:mb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative rounded-full bg-white/50 sm:w-80 dark:bg-white/10">
            <div
              role="tablist"
              aria-label="Section previews"
              onKeyDown={onKeyDown}
              className="grid grid-cols-3"
            >
              {previews.map((preview, i) => (
                <button
                  key={preview.name}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`preview-tab-${preview.name}`}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-controls={`preview-panel-${preview.name}`}
                  tabIndex={i === current ? 0 : -1}
                  onClick={() => setCurrent(i)}
                  className="h-11 cursor-pointer rounded-full text-sm font-medium text-current/75 outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-[#dccfff] dark:focus-visible:ring-offset-[#251c3f] [@media(hover:hover)]:hover:text-current"
                >
                  {preview.label}
                </button>
              ))}
            </div>
            {/* The same tabs in the selected colors. Only the current one shows through the clip. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-3 bg-zinc-900 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
              style={{ clipPath: clipToTab(current) }}
            >
              {previews.map((preview) => (
                <span key={preview.name} className="grid place-items-center">
                  {preview.label}
                </span>
              ))}
            </div>
          </div>
          <InstallCommand
            name={name}
            className="w-full rounded-3xl bg-white/70 lg:w-[35rem] dark:bg-white/10 [@media(hover:hover)]:hover:bg-white/90 dark:[@media(hover:hover)]:hover:bg-white/15"
          />
        </div>

        <div className="overflow-hidden rounded-2xl bg-background text-foreground shadow-[0_1px_2px_rgb(24_24_27/0.08),0_16px_40px_-16px_rgb(76_29_149/0.35)] has-[[role=tabpanel]:focus-visible]:ring-[3px] has-[[role=tabpanel]:focus-visible]:ring-[#8c52ff] dark:shadow-none">
          {previews.map(({ name: panel, View, panelClassName }, i) => (
            <div
              key={panel}
              id={`preview-panel-${panel}`}
              role="tabpanel"
              aria-labelledby={`preview-tab-${panel}`}
              tabIndex={i === current ? 0 : -1}
              hidden={i !== current}
              onClickCapture={ignoreEmptyLinks}
              className={cn(
                'grid min-h-[36rem] grid-cols-[minmax(0,1fr)] outline-none lg:min-h-[46.5rem]',
                panelClassName
              )}
            >
              <View />
            </div>
          ))}
        </div>

        <Link
          href={href}
          className="group mt-2 flex h-11 items-center justify-between rounded-full px-4 text-sm font-medium text-current/75 outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-current sm:mt-4 [@media(hover:hover)]:hover:text-current"
        >
          {title} docs and variants
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Section>
  );
};
```

## Boundaries

- Do NOT touch anything in `src/app/docs/`. Those components ship to users.
- Do NOT change `install-command.tsx` or `copy-command.tsx`.
- Do NOT add dependencies or run `build:registry`. No registry component changes.
- The working tree may have one uncommitted deletion in `page-sections.tsx`: the comment above `ignoreEmptyLinks`. That is the owner's edit. Keep the comment out.
- If the code differs in any other way from the excerpts above, STOP and report.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npm run lint` report no new errors.
- **Visual check**: run `npm run dev`, open `/#sections`, and check light and dark mode at 1440, 1024, 768, 390 and 320px:
  - The hero's grid starts at the top edge of the sheet.
  - No tab has a scrollbar inside the sheet, and the page never scrolls sideways.
  - From 1024px, the command box keeps the same left edge on every tab.
  - At 390px the command wraps and ends with the full file name, such as `pricing.json`.
  - Arrow keys, Home and End move between tabs. Tabbing to a panel shows a violet ring around the sheet.
- **Done when**: every check above passes.
