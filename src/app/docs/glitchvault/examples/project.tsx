"use client";

import { GlitchVault } from "../glitchvault";

const stats = [
  { label: "Tests", value: "128/128" },
  { label: "Build", value: "42s" },
  { label: "Coverage", value: "94%" },
];

export default function Project() {
  return (
    <div className="flex w-full justify-center p-4">
      <GlitchVault
        glitchColor="oklch(0.65 0.22 25)"
        glitchRadius={90}
        className="w-full max-w-md border bg-card text-card-foreground shadow-sm"
      >
        <div className="p-6">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z" />
                <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0" />
                <path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-tight">Project Launch</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                main · deployed 2 hours ago
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs font-medium">
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Ready
            </span>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Your application is ready for production with all tests passing.
          </p>

          <dl className="mt-4 grid grid-cols-3 divide-x rounded-lg border bg-background text-center">
            {stats.map((s) => (
              <div key={s.label} className="px-2 py-2.5">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              Deploy now
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-xs transition-all duration-200 hover:border-foreground/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              View details
            </button>
          </div>
        </div>
      </GlitchVault>
    </div>
  );
}
