"use client";

import Gradient, { gradientPresets } from "../gradient";

export default function PresetsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 p-6 sm:grid-cols-2">
      {(Object.keys(gradientPresets) as (keyof typeof gradientPresets)[]).map((name) => (
        <Gradient key={name} colors={name}>
          <div className="p-6">
            <p className="font-semibold capitalize">{name}</p>
            <p className="text-sm text-muted-foreground">colors=&quot;{name}&quot;</p>
          </div>
        </Gradient>
      ))}
    </div>
  );
}
