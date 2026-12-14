"use client";

import { RetroCard, RetroCardHeader, RetroCardTitle, RetroCardDescription, RetroCardContent, RetroCardFooter } from "./retro-card";

export default function RetroCardView() {
  return (
    <div className="grid w-full items-start gap-8 p-8 sm:grid-cols-2">
      <RetroCard>
        <RetroCardHeader>
          <RetroCardTitle>Hello world</RetroCardTitle>
          <RetroCardDescription>A simple retro card.</RetroCardDescription>
        </RetroCardHeader>
        <RetroCardContent className="font-mono text-sm">
          Bold borders, a hard shadow and a bright frame around a plain panel.
        </RetroCardContent>
        <RetroCardFooter className="font-mono text-xs">v1.0 · ready</RetroCardFooter>
      </RetroCard>

      <RetroCard accent="pink">
        <RetroCardContent className="space-y-2 text-center font-mono">
          <div className="text-4xl font-bold">1,337</div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">USERS ONLINE</div>
          <div className="h-1 w-full bg-black dark:bg-white" />
          <div className="text-xs">↑ 12% from yesterday</div>
        </RetroCardContent>
      </RetroCard>
    </div>
  );
}
