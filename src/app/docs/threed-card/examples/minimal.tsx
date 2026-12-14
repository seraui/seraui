"use client";

import { ThreeDCard } from "../threed-card";

export default function MinimalExample() {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      <ThreeDCard className="w-56" maxRotation={5} enableGlow={false} enableShadow={false} enableParallax={false}>
        <div className="p-5">
          <p className="font-medium">Minimal</p>
          <p className="mt-1 text-sm text-muted-foreground">Gentle tilt only: no glow, no shadow.</p>
        </div>
      </ThreeDCard>
      <ThreeDCard className="w-56" disabled>
        <div className="p-5">
          <p className="font-medium">Disabled</p>
          <p className="mt-1 text-sm text-muted-foreground">Looks the same, but never moves.</p>
        </div>
      </ThreeDCard>
    </div>
  );
}
