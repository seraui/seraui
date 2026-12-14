"use client";

import SpotlightCard, { spotlightHues } from "../spotlightcard";

export default function ColorsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4 p-6 sm:grid-cols-3">
      {(Object.keys(spotlightHues) as (keyof typeof spotlightHues)[]).map((c) => (
        <SpotlightCard key={c} color={c} size={200}>
          <div className="p-5">
            <p className="font-semibold capitalize">{c}</p>
            <p className="text-sm text-muted-foreground">color=&quot;{c}&quot;</p>
          </div>
        </SpotlightCard>
      ))}
      <SpotlightCard color="#22d3ee" size={200}>
        <div className="p-5">
          <p className="font-semibold">Custom</p>
          <p className="text-sm text-muted-foreground">color=&quot;#22d3ee&quot;</p>
        </div>
      </SpotlightCard>
    </div>
  );
}
