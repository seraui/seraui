"use client";

import { Carousel } from "./carousel";
import { slides } from "./examples/demo-data";

export default function CarouselView() {
  return (
    <div className="flex w-full justify-center p-4">
      <Carousel items={slides} label="Landscapes" />
    </div>
  );
}
