"use client";

import { ImageCarousel } from "./imagecarousel";
import { people } from "./examples/demo-data";

export default function ImageCarouselView() {
  return (
    <div className="flex w-full justify-center p-4">
      <ImageCarousel items={people} />
    </div>
  );
}
