"use client";

import * as React from "react";
import NftCard from "../nftmarketplace";

export default function StatesExample() {
  const [start] = React.useState(() => Date.now());
  const [liked, setLiked] = React.useState(true);
  return (
    <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-5 p-4 sm:grid-cols-3">
      <NftCard title="Fixed Price" creator="@studio" price="0.50" priceLabel="Buy now" actionLabel="Buy" onAction={() => {}} />
      <NftCard title="Ended Auction" creator="@studio" price="0.12" endsAt={start - 1000} onAction={() => {}} />
      <NftCard title="Controlled Like" creator="@studio" price="0.09" liked={liked} onLikedChange={setLiked} endsAt={start + 2 * 86400000 + 5 * 3600000} onAction={() => {}} />
    </div>
  );
}
