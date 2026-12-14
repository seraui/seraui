"use client";

import GlowButton from "./glow-button";

export default function SeraButtonView() {
  return (
    <div className="flex gap-5">
      <GlowButton variant="blue">Blue Glow</GlowButton>
      <GlowButton variant="pink">Pink Glow</GlowButton>
      <GlowButton variant="green">Green Glow</GlowButton>
    </div>
  );
}
