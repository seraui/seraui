"use client";

import { DecryptingText } from "../decrypting";

export default function HoverExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <DecryptingText
        replayOnHover
        text="Hover over me"
        speed={40}
        className="cursor-pointer text-3xl font-bold text-foreground md:text-5xl"
      />
    </div>
  );
}
