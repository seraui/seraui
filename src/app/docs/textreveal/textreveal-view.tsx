"use client";

import { TextReveal } from "./textreveal";

export default function TextRevealView() {
  return (
    <div className="flex w-full items-center justify-center p-6">
      <TextReveal
        text="Don’t wait for the perfect moment. Take the moment and make it perfect. Consistent effort, even when no one is watching, is what builds greatness over time."
        className="max-w-3xl text-center text-2xl font-bold leading-relaxed text-foreground"
      />
    </div>
  );
}
