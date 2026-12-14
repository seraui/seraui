"use client";

import { GlitchVault } from "./glitchvault";

export default function GlitchVaultView() {
  return (
    <div className="flex w-full justify-center p-4">
      <GlitchVault className="w-full max-w-sm border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col items-center p-8 text-center">
          <div className="flex size-24 items-center justify-center rounded-full border bg-muted text-sm text-muted-foreground">
            Hover me
          </div>
          <p className="mt-6 text-2xl font-bold tracking-wide">Aura</p>
          <p className="mt-1 text-sm text-muted-foreground">
            UI/UX Designer &amp; Developer
          </p>
          <button
            type="button"
            className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            View Profile
          </button>
        </div>
      </GlitchVault>
    </div>
  );
}
