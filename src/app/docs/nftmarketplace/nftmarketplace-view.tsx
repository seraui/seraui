"use client";

import * as React from "react";
import NftCard from "./nftmarketplace";

const H = 3600 * 1000;
const items = [
  { title: "Ethereal Dreams", creator: "@lumen", price: "0.047", lastBid: "0.04 ETH", inMs: 8 * H + 10 * 60000, edition: "1/1" },
  { title: "Crystal Harmony", creator: "@prism", price: "0.023", lastBid: "0.02 ETH", inMs: 10 * H + 40 * 60000, edition: "1/1" },
  { title: "Celestial Arch", creator: "@orbit", price: "0.034", lastBid: "0.03 ETH", inMs: 3 * H + 45 * 60000, edition: "1/1" },
  { title: "Quantum Sphere", creator: "@vector", price: "0.041", lastBid: "0.038 ETH", inMs: 30 * 3600 * 1000, edition: "1/1" },
];

export default function NftMarketplaceView() {
  const [start] = React.useState(() => Date.now());
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-1 gap-5 p-4 min-[480px]:grid-cols-2">
      {items.map((it) => (
        <NftCard
          key={it.title}
          title={it.title}
          creator={it.creator}
          price={it.price}
          lastBid={it.lastBid}
          edition={it.edition}
          endsAt={start + it.inMs}
          onAction={() => {}}
        />
      ))}
    </div>
  );
}
