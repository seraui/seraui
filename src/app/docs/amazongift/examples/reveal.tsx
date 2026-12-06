"use client";

import { GiftCard } from "../amazongift";

export default function RevealExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <GiftCard
        mode="reveal"
        brand="Amazon.com"
        amount={100}
        code="AS25NJZ1KLO9"
        accent="amber"
        note="Keep this code private. Anyone with it can spend the balance."
      />
    </div>
  );
}
