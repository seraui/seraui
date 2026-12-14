"use client";

import { RandomTextReveal } from "../randomtextreveal";

export default function OnViewExample() {
  return (
    <div className="flex w-full flex-col items-center gap-3 p-8 text-center text-3xl font-bold text-foreground md:text-5xl">
      <RandomTextReveal trigger="view" text="Appears as you scroll" duration={1200} />
      <RandomTextReveal
        trigger="view"
        characters="01"
        text="01100100 01100001 01110100 01100001"
        duration={1600}
        scrambledClassName="text-emerald-500"
        className="font-mono text-2xl"
      />
    </div>
  );
}
