"use client";

import { CurvedText } from "./curved-text";

export default function CurvedTextView() {
  return (
    <div className="w-full px-4">
      <CurvedText
        text="A helpful UI library for design engineers. Copy, paste, and make it yours."
        curveHeight={50}
        fontSize={56}
        height={200}
      />
      <p className="pb-2 text-center text-sm text-muted-foreground">Drag the text to move it.</p>
    </div>
  );
}
