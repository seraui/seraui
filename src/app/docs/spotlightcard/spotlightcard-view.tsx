"use client";

import SpotlightCard from "./spotlightcard";

const Bolt = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

export default function SpotlightCardView() {
  return (
    <div className="flex w-full justify-center p-6">
      <SpotlightCard color="purple" reveal className="w-full max-w-sm">
        <div className="space-y-4 p-6">
          <span className="inline-flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
            <Bolt className="size-5" />
          </span>
          <div>
            <p className="text-lg font-semibold">Lightning fast builds</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Move your pointer over the card. A soft light follows it, the edge glows and a hidden grid shows up under it.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background outline-none transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:opacity-90 active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Get started
          </button>
        </div>
      </SpotlightCard>
    </div>
  );
}
