"use client";

import { LiquidGlassButton } from "../liquid-glass";
import { GlassBackdrop } from "./backdrop";

// `tint` takes any CSS colour.
export default function LiquidGlassTinted() {
  return (
    <GlassBackdrop className="h-64">
      <div className="flex flex-wrap items-center justify-center gap-5">
        <LiquidGlassButton size="lg" tint="#38bdf8">Sky</LiquidGlassButton>
        <LiquidGlassButton size="lg" tint="#34d399">Mint</LiquidGlassButton>
        <LiquidGlassButton size="lg" tint="#f43f5e">Rose</LiquidGlassButton>
        <LiquidGlassButton size="lg" tint="#0f172a" borderRadius={999}>
          Night
        </LiquidGlassButton>
      </div>
    </GlassBackdrop>
  );
}
