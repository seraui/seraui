"use client";

import { DecryptingText } from "../decrypting";

export default function RandomExample() {
  return (
    <div className="flex w-full flex-col items-center gap-3 p-8 text-center text-xl font-semibold text-foreground md:text-3xl">
      <DecryptingText order="random" speed={45} text="ACCESS GRANTED" />
      <DecryptingText order="center" speed={45} text="FROM THE CENTER OUT" />
    </div>
  );
}
