"use client";

import { RetroCard, RetroCardContent, RetroCardTitle, RetroCardDescription, retroAccents } from "../retro-card";

export default function AccentsExample() {
  return (
    <div className="grid w-full items-start gap-6 p-8 sm:grid-cols-3">
      {(Object.keys(retroAccents) as (keyof typeof retroAccents)[]).map((a) => (
        <RetroCard key={a} accent={a}>
          <RetroCardContent>
            <RetroCardTitle>{a}</RetroCardTitle>
            <RetroCardDescription>accent=&quot;{a}&quot;</RetroCardDescription>
          </RetroCardContent>
        </RetroCard>
      ))}
    </div>
  );
}
