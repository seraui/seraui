"use client";

import RetroButton from "./retro-button";

export default function RetroButtonView() {
  return (
    <div className="flex w-full flex-col items-center gap-8 p-8">
      <div className="flex flex-wrap items-center justify-center gap-5">
        <RetroButton>Default</RetroButton>
        <RetroButton variant="secondary">Secondary</RetroButton>
        <RetroButton variant="outline">Outline</RetroButton>
        <RetroButton variant="destructive">Delete</RetroButton>
        <RetroButton variant="link">Link</RetroButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-5">
        <RetroButton size="sm">Small</RetroButton>
        <RetroButton>Default</RetroButton>
        <RetroButton size="lg">Large</RetroButton>
        <RetroButton disabled>Disabled</RetroButton>
      </div>
    </div>
  );
}
