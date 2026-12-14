"use client";

import { ImageSwiper, type ImageSwiperItem } from "./imageswiper";

const items: ImageSwiperItem[] = [
  { src: "https://i.pinimg.com/736x/d6/8a/12/d68a121e960094f99ad8acd37505fb7d.jpg", title: "Crimson Forest", description: "Autumn light through red leaves" },
  { src: "https://i.pinimg.com/736x/21/16/f7/2116f71f9d51d875e44d809f074ff079.jpg", title: "Misty Mountains", description: "Early fog over the ridge" },
  { src: "https://i.pinimg.com/1200x/fe/c2/0d/fec20d2958059b8463bffb138d4eaac6.jpg", title: "Floating Islands", description: "Rock and waterfalls in the sky" },
  { src: "https://i.pinimg.com/736x/84/dc/62/84dc62de850a34a9d420c97f3a2d58f4.jpg", title: "Crystal Cave", description: "Blue glow underground" },
  { src: "https://i.pinimg.com/1200x/be/c3/7e/bec37e2c43e703f922f887db2578ce2e.jpg", title: "Sunset Peaks", description: "Last light on the summit" },
  { src: "https://i.pinimg.com/736x/47/dd/47/47dd47b0d66c2fa641e03e370bcb5433.jpg", title: "Night Sky", description: "Stars over a quiet valley" },
];

export default function ImageSwiperView() {
  return (
    <div className="flex w-full items-center justify-center p-4">
      <ImageSwiper items={items} />
    </div>
  );
}
