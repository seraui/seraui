"use client";

import FallingGlitch from "./falling-glitch";

export default function FallingGlitchView() {
  return (
    <div className="w-full p-4">
      <FallingGlitch className="h-72 rounded-xl border">
        <div role="heading" aria-level={2} className="text-6xl font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-7xl">
          Sera UI
        </div>
      </FallingGlitch>
    </div>
  );
}
