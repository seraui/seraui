"use client";

import { GradientTabs, type GradientTab } from "../doctabs-gradient";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const tabs: GradientTab[] = [
  {
    value: "favorites",
    label: "Favorites",
    gradient: "from-yellow-400 to-orange-500",
    icon: icon(<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />),
    description: "Your most loved items, carefully picked for you. See what makes your collection special.",
  },
  {
    value: "love",
    label: "Love",
    gradient: "from-pink-400 to-red-500",
    icon: icon(<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />),
    description: "Things that bring joy. Moments and memories that make life beautiful.",
  },
  {
    value: "energy",
    label: "Energy",
    gradient: "from-blue-400 to-purple-500",
    icon: icon(<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />),
    description: "High-powered content that wakes you up. Get ready for a fast ride.",
  },
  {
    value: "music",
    label: "Music",
    gradient: "from-green-400 to-teal-500",
    icon: icon(<><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>),
    description: "Melodies and beats that move you. Let the music take you away.",
  },
];

export default function GradientExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <GradientTabs tabs={tabs} autoPlay={5000} />
    </div>
  );
}
