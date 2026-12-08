"use client";

import * as React from "react";
import { ColorPaletteGenerator, generatePalette } from "../colorpalette";

// A simple generator: no menus and no export, and a live card that uses the base colour.
export default function PaletteBrand() {
  const [color, setColor] = React.useState("#10B981");
  const shades = generatePalette(color, "shades")[0].swatches;
  const at = (w: string) => shades.find((s) => s.name === w)!;
  return (
    <div className="w-full space-y-4">
      <ColorPaletteGenerator defaultColor={color} showControls={false} showExport={false} onColorChange={setColor} className="pb-0" />
      <div className="mx-auto max-w-sm px-4 pb-6">
        <div className="rounded-xl border p-5 shadow-sm" style={{ backgroundColor: at("50").hex, borderColor: at("200").hex }}>
          <p className="font-semibold" style={{ color: at("900").hex }}>Your brand card</p>
          <p className="mt-1 text-sm" style={{ color: at("700").hex }}>Built from the 50, 200, 700 and 900 shades.</p>
          <span className="mt-4 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium" style={{ backgroundColor: at("600").hex, color: at("600").text }}>Get started</span>
        </div>
      </div>
    </div>
  );
}
