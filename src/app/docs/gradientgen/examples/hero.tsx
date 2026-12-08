"use client";

import * as React from "react";
import { GradientGenerator, GradientPreview, defaultGradient, type GradientValue } from "../gradientgen";

// Use `onChange` to paint your own page with the gradient.
export default function GradientHero() {
  const [value, setValue] = React.useState<GradientValue>(defaultGradient);
  return (
    <div className="w-full space-y-2">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <GradientPreview value={value} className="flex min-h-48 items-center justify-center">
          <div className="px-6 text-center text-white drop-shadow">
            <h3 className="text-2xl font-bold">Your headline</h3>
            <p className="mt-1 text-sm text-white/90">This banner follows the generator below.</p>
          </div>
        </GradientPreview>
      </div>
      <GradientGenerator defaultValue={value} showPresets={false} showOutput={false} onChange={(v) => setValue(v)} />
    </div>
  );
}
