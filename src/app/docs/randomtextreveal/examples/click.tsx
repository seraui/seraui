"use client";

import { RandomTextReveal } from "../randomtextreveal";

export default function ClickExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <button
        type="button"
        className="cursor-pointer rounded-lg border border-border bg-card px-6 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <RandomTextReveal trigger="click" text="Click to scramble" className="[&]:cursor-pointer" tabIndex={-1} />
      </button>
    </div>
  );
}
