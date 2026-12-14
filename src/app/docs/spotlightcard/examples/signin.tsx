"use client";

import SpotlightCard from "../spotlightcard";

const providers = ["Google", "GitHub"];

export default function SignInExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <SpotlightCard color="#14b8a6" size={300} className="w-full max-w-sm">
        <div className="space-y-6 p-8 text-center">
          <div>
            <div role="heading" aria-level={3} className="text-2xl font-bold tracking-tight">Sign in</div>
            <p className="mt-1 text-sm text-muted-foreground">Choose your preferred login method</p>
          </div>
          <div className="flex flex-col gap-3">
            {providers.map((p) => (
              <button
                key={p}
                type="button"
                className="inline-flex h-10 w-full items-center justify-center rounded-md border bg-background text-sm font-medium outline-none transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:bg-accent active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Continue with {p}
              </button>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
