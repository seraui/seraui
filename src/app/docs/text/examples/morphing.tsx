"use client";

import { MorphingText } from "../morphing-text";

export default function MorphingExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <MorphingText
        words={["Create", "Design", "Ship", "Repeat"]}
        className="text-5xl font-black tracking-tight md:text-7xl"
      />
    </div>
  );
}
