"use client";

import { RandomTextReveal } from "./randomtextreveal";

export default function RandomTextRevealView() {
  return (
    <div className="flex w-full flex-col items-center gap-3 p-10 text-center">
      <RandomTextReveal
        text="Hover over this text to see the magic!"
        className="text-2xl font-bold text-foreground md:text-4xl"
      />
      <p className="text-sm text-muted-foreground">Move the pointer over it, or Tab to it.</p>
    </div>
  );
}
