'use client';

import { useState } from 'react';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/app/docs/radio-buttons/radio-buttons';
import { cn } from '@/lib/utils';

const themes = [
  { name: 'Blue', primary: '#2563eb' },
  { name: 'Rose', primary: '#e11d48' },
  { name: 'Violet', primary: '#7c3aed' },
  { name: 'Green', primary: '#15803d' },
  { name: 'Orange', primary: '#c2410c' },
];

/** One component, five values of `--primary`: shows that components follow the theme. */
export const ThemeDemo = () => {
  const [theme, setTheme] = useState(themes[0]);

  return (
    <div
      className="overflow-hidden rounded-2xl border bg-card"
      style={
        {
          '--primary': theme.primary,
          '--primary-foreground': '#fff',
          '--ring': theme.primary,
        } as React.CSSProperties
      }
    >
      <div className="flex items-center justify-between gap-4 border-b px-4 py-2 sm:px-5">
        <code className="min-w-0 truncate font-mono text-xs text-muted-foreground sm:text-sm">
          --primary: <span className="text-foreground">{theme.primary}</span>
        </code>
        <div role="group" aria-label="Theme color" className="-mr-2 flex">
          {themes.map((t) => (
            <button
              key={t.name}
              type="button"
              aria-label={t.name}
              aria-pressed={t === theme}
              onClick={() => setTheme(t)}
              className="group grid size-8 cursor-pointer sm:size-9 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'size-5 rounded-full ring-offset-2 ring-offset-card transition-[box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-90 motion-reduce:group-active:scale-100',
                  t === theme && 'ring-2 ring-foreground'
                )}
                style={{ backgroundColor: t.primary }}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <p className="mb-3 text-sm font-medium">Choose a plan</p>
        <RadioGroup variant="card" defaultValue="pro" aria-label="Plan">
          <RadioGroupItem
            value="starter"
            label="Starter"
            description="One project, for trying things out."
          />
          <RadioGroupItem
            value="pro"
            label="Pro"
            description="Unlimited projects and custom domains."
          />
          <RadioGroupItem
            value="team"
            label="Team"
            description="Shared projects and roles."
          />
        </RadioGroup>
      </div>
    </div>
  );
};
