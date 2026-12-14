"use client";

import { ThreeDCard } from "../threed-card";

export default function ImageExample() {
  return (
    <div className="flex justify-center p-6">
      <ThreeDCard className="w-72" maxRotation={14} hoverScale={1.04} glowOpacity={0.25}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://i.pinimg.com/736x/17/b2/19/17b2199dcec49a9613da56cadc928af4.jpg"
          alt="A card with a photo"
          className="aspect-[3/4] w-full rounded-2xl object-cover"
        />
      </ThreeDCard>
    </div>
  );
}
