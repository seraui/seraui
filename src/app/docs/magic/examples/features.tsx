"use client";

import { MagicCard } from "../magic";

const features = [
  { title: "Follows your pointer", text: "The border and the inside light move with the cursor." },
  { title: "Keyboard friendly", text: "Focus a button inside, and the light appears in the middle." },
  { title: "Soft on motion", text: "Only the fade is animated, and it is off for reduced motion." },
];

export default function FeaturesExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4 p-4 sm:grid-cols-3">
      {features.map((f) => (
        <MagicCard key={f.title} className="rounded-2xl" spotlightOpacity={0.14}>
          <div className="space-y-2 p-6">
            <p className="font-semibold">{f.title}</p>
            <p className="text-sm text-muted-foreground">{f.text}</p>
            <button type="button" className="mt-2 rounded-md border px-3 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50">
              Learn more
            </button>
          </div>
        </MagicCard>
      ))}
    </div>
  );
}
