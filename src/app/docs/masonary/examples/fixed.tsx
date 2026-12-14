"use client";

import { MasonryGrid, MasonryTile } from "../masonary";

const tiles = [
  { title: "Aurora", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop", ratio: 1.4 }, { title: "Canyon", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600&auto=format&fit=crop", ratio: 0.9 }, { title: "Glacier", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop", ratio: 1.1 },
  { title: "Dunes", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop", ratio: 0.8 }, { title: "Reef", image: "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=600&auto=format&fit=crop", ratio: 1.3 }, { title: "Meadow", image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=600&auto=format&fit=crop", ratio: 1 },
];

export default function FixedExample() {
  return (
    <div className="mx-auto w-full max-w-sm p-4">
      <MasonryGrid
        items={tiles}
        columns={2}
        gap={8}
        getKey={(t) => t.title}
        getRatio={(t) => t.ratio}
        renderItem={(t) => <MasonryTile title={t.title} image={t.image} ratio={t.ratio} defaultLiked={t.title === "Reef"} />}
      />
    </div>
  );
}
