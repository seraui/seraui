"use client";

import { GiftCard } from "./amazongift";

export default function AmazonGiftView() {
  return (
    <div className="flex w-full justify-center p-4">
      <GiftCard
        onRedeem={async (code) => {
          await new Promise((r) => setTimeout(r, 1000));
          if (code.replace(/-/g, "") !== "AS25NJZ1KLO9") throw new Error("That code is not valid. Try AS25-NJZ1-KLO9.");
        }}
      />
    </div>
  );
}
