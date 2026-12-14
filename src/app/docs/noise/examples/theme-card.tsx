"use client";

import { Noise } from "../noise";

export default function ThemeCard() {
  return (
    <div className="flex w-full justify-center p-4">
      <Noise
        blend="soft-light"
        intensity={0.6}
        className="w-80 rounded-xl border bg-card text-card-foreground shadow-sm"
      >
        <div className="space-y-2 p-6">
          <p className="text-lg font-semibold">Theme card</p>
          <p className="text-sm text-muted-foreground">
            Uses your card colors in light and dark mode, with a soft grain on top.
          </p>
          <button
            type="button"
            className="mt-3 cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Get started
          </button>
        </div>
      </Noise>
    </div>
  );
}
