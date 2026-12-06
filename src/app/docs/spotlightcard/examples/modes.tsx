"use client";

import SpotlightCard from "../spotlightcard";

const modes = [
  { name: "Border only", props: { spotlight: false }, text: "spotlight={false}" },
  { name: "Inside only", props: { border: false }, text: "border={false}" },
  { name: "Hidden grid", props: { reveal: true, color: "green" }, text: "reveal" },
] as const;

export default function ModesExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4 p-6 sm:grid-cols-3">
      {modes.map((m) => (
        <SpotlightCard key={m.name} size={220} {...m.props}>
          <div className="p-5">
            <p className="font-semibold">{m.name}</p>
            <p className="text-sm text-muted-foreground">{m.text}</p>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
