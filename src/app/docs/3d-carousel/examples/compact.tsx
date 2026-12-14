"use client";

import { ThreeDCarousel } from "../3d-carousel";

export default function CompactExample() {
  return (
    <div className="flex w-full justify-center py-4">
      <ThreeDCarousel radius={150} cardWidth={110} cardHeight={150} speed={12} />
    </div>
  );
}
