"use client";

import { TextReveal } from "../textreveal";

export default function ByCharacterExample() {
  return (
    <div className="flex w-full items-center justify-center p-8">
      <TextReveal
        by="character"
        text="Every letter counts"
        className="text-center text-4xl font-bold text-foreground md:text-6xl"
      />
    </div>
  );
}
