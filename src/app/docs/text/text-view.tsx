"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { TextAnimation, type TextAnimationEffect } from "./text";

const effects: TextAnimationEffect[] = ["slide-in", "scale-in", "blur-in", "bounce", "pop-in", "wave"];

export default function TextView() {
  const [effect, setEffect] = React.useState<TextAnimationEffect>("slide-in");
  const [run, setRun] = React.useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-8 p-6">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Effect">
        {effects.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={effect === name}
            onClick={() => {
              setEffect(name);
              setRun((r) => r + 1);
            }}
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
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          disabled={effect === "wave"}
          title={effect === "wave" ? "Wave loops, so there is nothing to replay" : undefined}
          className="cursor-pointer rounded-full border border-border bg-card px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          Replay
        </button>
      </div>
      <TextAnimation
        key={`${effect}-${run}`}
        as="p"
        effect={effect}
        text="Simplicity is the ultimate sophistication."
        className="max-w-xl text-center text-3xl font-bold leading-[1.35] tracking-tight md:text-5xl md:leading-[1.3]"
      />
    </div>
  );
}
