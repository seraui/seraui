"use client";

import { GradientGenerator, stopsFromColors } from "../gradientgen";

// A smaller version: a radial start, no presets and no code box.
export default function GradientSimple() {
  return <GradientGenerator defaultValue={{ type: "radial", angle: 0, x: 30, y: 30, stops: stopsFromColors(["#fde68a", "#f97316", "#7c2d12"]) }} showPresets={false} showOutput={false} />;
}
