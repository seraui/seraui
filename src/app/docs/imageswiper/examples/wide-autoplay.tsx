"use client";

import { ImageSwiper, type ImageSwiperItem } from "../imageswiper";

const items: ImageSwiperItem[] = [
  { src: "https://i.pinimg.com/736x/84/dc/62/84dc62de850a34a9d420c97f3a2d58f4.jpg", title: "Crystal Cave" },
  { src: "https://i.pinimg.com/1200x/be/c3/7e/bec37e2c43e703f922f887db2578ce2e.jpg", title: "Sunset Peaks" },
  { src: "https://i.pinimg.com/736x/47/dd/47/47dd47b0d66c2fa641e03e370bcb5433.jpg", title: "Night Sky" },
  { src: "https://i.pinimg.com/736x/05/01/bc/0501bcd327d9df915e83154bbf9456e3.jpg", title: "Ancient Ruins" },
];

export default function WideAutoplay() {
  return (
    <div className="flex w-full items-center justify-center p-4">
      <ImageSwiper
        items={items}
        aspectRatio="4 / 3"
        autoPlay={3500}
        controls={false}
        visible={3}
        className="w-72 sm:w-96"
      />
    </div>
  );
}
