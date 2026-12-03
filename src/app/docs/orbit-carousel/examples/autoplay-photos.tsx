"use client";

import { OrbitCarousel, type OrbitCarouselItem } from "../orbit-carousel";

// Example data: made-up names with sample portraits.
const portrait = (kind: "men" | "women", n: number) =>
  `https://randomuser.me/api/portraits/${kind}/${n}.jpg`;

const customers: OrbitCarouselItem[] = [
  { title: "Maya Chen", subtitle: "Design Lead", description: "“Shipped our docs in a day.”", image: portrait("women", 44) },
  { title: "Leo Martins", subtitle: "Frontend Engineer", description: "“The tokens just worked.”", image: portrait("men", 32) },
  { title: "Sara Idowu", subtitle: "Product Manager", description: "“Our team adopted it fast.”", image: portrait("women", 68) },
  { title: "Jon Park", subtitle: "Founder", description: "“Great defaults, easy to extend.”", image: portrait("men", 75) },
  { title: "Amelia Ross", subtitle: "CTO", description: "“Accessible out of the box.”", image: portrait("women", 12) },
];

export default function AutoplayPhotosExample() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitCarousel
        className="max-w-[420px]"
        items={customers}
        autoplay={3500}
        label="Customer quotes"
      />
    </div>
  );
}
