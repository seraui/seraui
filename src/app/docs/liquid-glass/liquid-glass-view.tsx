"use client";

import { LiquidGlassButton } from "./liquid-glass";

export default function LiquidGlassView() {
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900">
      <img
        src="https://images.unsplash.com/photo-1744125156184-e0d7e0bc04c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="relative z-10 flex size-full flex-wrap items-center justify-center gap-4 p-6">
        <LiquidGlassButton variant="subtle" size="sm">
          Subtle
        </LiquidGlassButton>
        <LiquidGlassButton>Default</LiquidGlassButton>
        <LiquidGlassButton variant="bold" size="lg">
          Bold
        </LiquidGlassButton>
        <LiquidGlassButton variant="ghost" textClassName="text-white/80">
          Ghost
        </LiquidGlassButton>
        <LiquidGlassButton size="icon" aria-label="Cool">
          <span aria-hidden="true">😎</span>
        </LiquidGlassButton>
      </div>
    </div>
  );
}
