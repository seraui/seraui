"use client";

import RetroButton from "../retro-button";

export default function LinkExample() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-5 p-8">
      <RetroButton asChild>
        <a href="#docs">Read the docs</a>
      </RetroButton>
      <RetroButton asChild variant="outline" size="lg">
        <a href="#github">View on GitHub</a>
      </RetroButton>
    </div>
  );
}
