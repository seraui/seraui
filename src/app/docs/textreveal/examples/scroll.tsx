"use client";

import { TextReveal } from "../textreveal";

export default function ScrollExample() {
  return (
    <div className="flex w-full items-center justify-center px-6 py-16">
      <TextReveal
        variant="scroll"
        text="Scroll slowly and watch each word light up. The sentence reads as a whole the moment you reach the end, so the effect never hides anything for good."
        className="max-w-2xl text-3xl font-semibold leading-snug text-foreground"
      />
    </div>
  );
}
