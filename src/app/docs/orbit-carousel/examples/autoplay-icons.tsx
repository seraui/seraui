"use client";

import { OrbitCarousel, type OrbitCarouselItem } from "../orbit-carousel";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const features: OrbitCarouselItem[] = [
  { title: "Fast", subtitle: "Zero-runtime animation", description: "Motion runs on CSS transitions, not JavaScript frames.", icon: icon("M13 2L3 14h9l-1 8 10-12h-9l1-8z") },
  { title: "Secure", subtitle: "Safe by default", description: "No remote scripts and no extra packages.", icon: icon("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z") },
  { title: "Searchable", subtitle: "Find anything", description: "Keyboard friendly and screen reader labeled.", icon: icon("M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z") },
  { title: "Themed", subtitle: "Light and dark", description: "Uses your design tokens for every color.", icon: icon("M12 3a9 9 0 109 9c0-.5 0-1-.1-1.5A5 5 0 0113.5 3.1C13 3 12.5 3 12 3z") },
  { title: "Flexible", subtitle: "Bring your content", description: "Any item can carry an icon, image or text.", icon: icon("M4 6h16M4 12h16M4 18h16") },
];

export default function AutoplayIconsExample() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitCarousel
        className="max-w-[420px]"
        items={features}
        autoplay={3500}
        label="Product features"
      />
    </div>
  );
}
