"use client";

import { ColorPalette, generatePalette } from "../colorpalette";

// Show a ready palette. Here, a brand colour as a 50–950 scale.
export default function PaletteSwatches() {
  return (
    <div className="w-full p-6">
      <ColorPalette groups={generatePalette("#0EA5E9", "shades")} />
    </div>
  );
}
