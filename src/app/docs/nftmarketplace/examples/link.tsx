"use client";

import NftCard from "../nftmarketplace";

export default function LinkExample() {
  return (
    <div className="mx-auto w-full max-w-xs p-4">
      <NftCard title="Open The Details" creator="@studio" price="0.35" href="#details" edition="Edition of 10" />
    </div>
  );
}
