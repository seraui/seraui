"use client";

import { CardCarousel } from "./enhanced-carousel";
import { slides } from "./examples/demo-data";

export default function CardCarouselView() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <header className="mb-8 text-center">
        <p className="text-3xl font-bold md:text-4xl">Explore Worlds</p>
        <p className="mt-2 text-muted-foreground">Drag, swipe or use the arrows to journey through magical landscapes.</p>
      </header>
      <CardCarousel items={slides} label="Worlds" />
    </div>
  );
}
