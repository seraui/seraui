"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { FlipWords, type FlipWordsEffect } from "./flipwords";

const effects: FlipWordsEffect[] = ["blur", "flip", "slide", "fade"];

export default function FlipwordsView() {
  const [effect, setEffect] = React.useState<FlipWordsEffect>("blur");

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-8 p-8 text-center">
      <div className="flex gap-2" role="group" aria-label="Effect">
        {effects.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={effect === name}
            onClick={() => setEffect(name)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              effect === name
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="text-4xl font-bold leading-tight text-foreground md:text-6xl md:leading-tight">
        I love{" "}
        <FlipWords
          key={effect}
          effect={effect}
          words={["creating", "building", "designing", "crafting", "coding"]}
          className="text-primary"
          duration={2200}
          reserveSpace
        />
        <br />
        amazing experiences
      </p>
    </div>
  );
}
