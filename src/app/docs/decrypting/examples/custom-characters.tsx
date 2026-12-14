"use client";

import { DecryptingText } from "../decrypting";

export default function CustomCharactersExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <DecryptingText
        characters="01"
        speed={70}
        scrambleInterval={60}
        text="Decoding binary stream..."
        scrambledClassName="text-emerald-500"
        className="text-2xl font-semibold text-foreground md:text-4xl"
      />
    </div>
  );
}
