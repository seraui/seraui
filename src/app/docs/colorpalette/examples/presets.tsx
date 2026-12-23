"use client";

import * as React from "react";
import { ColorPalette, presetPalettes, presetPaletteGroups } from "../colorpalette";

// Pick one of the twenty built-in palettes. Its swatches copy like any other palette.
export default function PalettePresets() {
  const [name, setName] = React.useState(presetPalettes[0].name);
  const preset = presetPalettes.find((p) => p.name === name) ?? presetPalettes[0];

  return (
    <div className="w-full space-y-5 p-6">
      <div role="group" aria-label="Built-in palettes" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {presetPalettes.map((p) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={p.name === name}
            onClick={() => setName(p.name)}
            className={`cursor-pointer space-y-2 rounded-lg border bg-background p-2 text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none ${p.name === name ? "border-primary ring-1 ring-primary" : ""}`}
          >
            <span aria-hidden="true" className="flex h-6 overflow-hidden rounded">
              {p.colors.map((color) => (
                <span key={color} className="flex-1" style={{ backgroundColor: color }} />
              ))}
            </span>
            <span className="block text-left text-sm font-medium">{p.name}</span>
          </button>
        ))}
      </div>
      <ColorPalette groups={presetPaletteGroups(preset)} />
    </div>
  );
}
