"use client";

import { MasonryGrid, MasonryTile } from "./masonary";

const photos = [
  { title: "Misty Mountain Valley", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=800&auto=format&fit=crop", ratio: 1.3 },
  { title: "Lakeside Cabin", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop", ratio: 0.8 },
  { title: "Sunlight Through Forest", image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop", ratio: 1.5 },
  { title: "Dramatic Mountain Peak", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop", ratio: 1 },
  { title: "Golden Hour on River", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop", ratio: 0.75 },
  { title: "Green Rolling Hills", image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop", ratio: 1.2 },
  { title: "Waterfall Oasis", image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop", ratio: 1.45 },
  { title: "Crashing Ocean Waves", image: "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=800&auto=format&fit=crop", ratio: 0.9 },
  { title: "Beach Sunset", image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=800&auto=format&fit=crop", ratio: 1.1 },
  { title: "Path in the Woods", image: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?q=80&w=800&auto=format&fit=crop", ratio: 1.35 },
  { title: "Hot Air Balloons", image: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?q=80&w=800&auto=format&fit=crop", ratio: 0.85 },
  { title: "Starry Night Sky", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop", ratio: 1.25 },
];

export default function MasonaryView() {
  return (
    <div className="w-full p-4">
      <MasonryGrid
        items={photos}
        columnWidth={170}
        gap={12}
        getKey={(p) => p.title}
        getRatio={(p) => p.ratio}
        renderItem={(p) => <MasonryTile title={p.title} image={p.image} ratio={p.ratio} />}
      />
    </div>
  );
}
