"use client";

import { GlitchVault } from "../glitchvault";

const tiles = [
  { name: "Green", color: "#00c853" },
  { name: "Amber", color: "#ffb300" },
  { name: "Binary", color: "var(--primary)", characters: "01" },
];

export default function Colors() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 p-4 sm:grid-cols-3">
      {tiles.map((t) => (
        <GlitchVault
          key={t.name}
          glitchColor={t.color}
          characters={t.characters}
          glitchRadius={70}
          className="flex h-32 items-center justify-center rounded-xl border bg-card text-sm font-medium"
        >
          {t.name}
        </GlitchVault>
      ))}
    </div>
  );
}
