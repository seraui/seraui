"use client";

import { TextAnimation } from "../text";

export default function ByWordExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <TextAnimation
        effect="blur-in"
        by="word"
        stagger={180}
        text="Design that feels effortless"
        className="text-center text-3xl font-bold md:text-5xl"
      />
    </div>
  );
}
