"use client";

import { useState } from "react";
import { InfiniteGrid, type InfiniteGridItem } from "../infinite-grid";

const items: InfiniteGridItem[] = [
  { src: "https://i.pinimg.com/736x/d6/8a/12/d68a121e960094f99ad8acd37505fb7d.jpg", title: "Crimson Forest" },
  { src: "https://i.pinimg.com/736x/21/16/f7/2116f71f9d51d875e44d809f074ff079.jpg", title: "Misty Mountains" },
  { src: "https://i.pinimg.com/1200x/fe/c2/0d/fec20d2958059b8463bffb138d4eaac6.jpg", title: "Floating Islands" },
  { src: "https://i.pinimg.com/736x/84/dc/62/84dc62de850a34a9d420c97f3a2d58f4.jpg", title: "Crystal Cave" },
  { src: "https://i.pinimg.com/1200x/be/c3/7e/bec37e2c43e703f922f887db2578ce2e.jpg", title: "Sunset Peaks" },
  { src: "https://i.pinimg.com/736x/47/dd/47/47dd47b0d66c2fa641e03e370bcb5433.jpg", title: "Night Sky" },
  { src: "https://i.pinimg.com/736x/05/01/bc/0501bcd327d9df915e83154bbf9456e3.jpg", title: "Ancient Ruins" },
  { src: "https://i.pinimg.com/736x/c1/46/be/c146bebffca026d2c4fa76cc85aac917.jpg", title: "Magical Tree" },
];

export default function Selectable() {
  const [picked, setPicked] = useState<InfiniteGridItem | null>(null);

  return (
    <div className="w-full space-y-3">
      <div className="h-[320px] w-full">
        <InfiniteGrid
          items={items}
          cardWidth={200}
          cardHeight={140}
          gap={10}
          hint="Drag, then click a card"
          onSelect={setPicked}
        />
      </div>
      <p className="text-center text-sm text-muted-foreground" role="status">
        {picked ? `Selected: ${picked.title}` : "Nothing selected yet"}
      </p>
    </div>
  );
}
