'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import HeroView from '@/app/docs/hero/hero-view';
import LoginView from '@/app/docs/login/login-view';
import PricingView from '@/app/docs/pricing/pricing-view';
import { cn } from '@/lib/utils';
import { CopyCommand } from './copy-command';
import { Section, SectionHeader } from './section';

const previews = [
  { name: 'hero', label: 'Hero', View: HeroView },
  { name: 'pricing', label: 'Pricing', View: PricingView },
  { name: 'login', label: 'Login', View: LoginView },
];

/** Links in the demos point to "#", which would jump to the top of this page. */
const ignoreEmptyLinks = (e: React.MouseEvent) => {
  if ((e.target as Element).closest('a[href="#"]')) e.preventDefault();
};

export const PageSections = () => {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { name, label } = previews[current];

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
    <Section id="sections">
      <SectionHeader
        id="sections"
        title="Start with whole sections"
        description="Finished, responsive and ready for your copy. Try them here, then install the one you need."
      />

      <div className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex flex-col gap-3 border-b p-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Section previews"
            onKeyDown={onKeyDown}
            className="flex gap-1"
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
                className={cn(
                  'h-11 flex-1 cursor-pointer rounded-lg px-4 text-sm font-medium outline-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:active:scale-100 lg:flex-none',
                  i === current
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground [@media(hover:hover)]:hover:text-foreground'
                )}
              >
                {preview.label}
              </button>
            ))}
          </div>
          <CopyCommand
            command={`npx shadcn@latest add https://seraui.com/registry/${name}.json`}
            className="w-full lg:w-auto"
          />
        </div>

        {previews.map(({ name: panel, View }, i) => (
          <div
            key={panel}
            id={`preview-panel-${panel}`}
            role="tabpanel"
            aria-labelledby={`preview-tab-${panel}`}
            tabIndex={i === current ? 0 : -1}
            hidden={i !== current}
            onClickCapture={ignoreEmptyLinks}
            className="h-[38rem] overflow-y-auto bg-background outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:h-[44rem]"
          >
            <div className="flex min-h-full items-center">
              <View />
            </div>
          </div>
        ))}

        <Link
          href={`/docs/${name}`}
          className="group flex items-center justify-between border-t px-4 py-3 text-sm font-medium text-muted-foreground outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground"
        >
          {label} docs and variants
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none [@media(hover:hover)]:group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Section>
  );
};
