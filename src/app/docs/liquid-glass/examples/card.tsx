"use client";

import { LiquidGlass, LiquidGlassButton } from "../liquid-glass";
import { GlassBackdrop } from "./backdrop";

// LiquidGlass is a plain surface: put any content inside it.
export default function LiquidGlassCard() {
  return (
    <GlassBackdrop className="h-96">
      <LiquidGlass
        borderRadius={28}
        borderWidth={0.12}
        distortionScale={-70}
        blur={18}
        backgroundOpacity={0.12}
        className="w-full max-w-xs p-6"
      >
        <div className="flex w-full flex-col gap-3 text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.4)]">
          <h3 className="text-lg font-semibold">Weekly report</h3>
          <p className="text-sm text-white/90">Sign-ups are up 18% and nobody has reported a bug since Tuesday.</p>
          <LiquidGlassButton variant="subtle" size="sm" className="self-start">
            Open report
          </LiquidGlassButton>
        </div>
      </LiquidGlass>
    </GlassBackdrop>
  );
}
