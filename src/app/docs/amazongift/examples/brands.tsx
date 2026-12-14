"use client";

import { GiftCard } from "../amazongift";

export default function BrandsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 p-4 md:grid-cols-2">
      <GiftCard
        brand="Spotify"
        amount={25}
        currency="EUR"
        accent="emerald"
        buttonLabel="Add to my account"
        note={null}
        onRedeem={() => new Promise((r) => setTimeout(r, 800))}
      />
      <GiftCard
        brand="Bookshop"
        amount={49.5}
        currency="GBP"
        accent="rose"
        title="A gift for you"
        description="Someone sent you a book budget. Enter the code to use it."
        buttonLabel="Redeem"
        note={null}
        onRedeem={() => new Promise((r) => setTimeout(r, 800))}
      />
    </div>
  );
}
