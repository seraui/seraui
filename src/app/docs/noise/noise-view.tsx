"use client";

import { Noise } from "./noise";

const cards = [
  { name: "Deep Ocean", bg: "bg-blue-700" },
  { name: "Electric Purple", bg: "bg-violet-600" },
  { name: "Forest Green", bg: "bg-emerald-700" },
  { name: "Classic Black", bg: "bg-zinc-900" },
  { name: "Crimson Red", bg: "bg-red-700" },
  { name: "Vibrant Orange", bg: "bg-orange-500" },
];

export default function NoiseView() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <Noise
          key={c.name}
          className={`${c.bg} flex aspect-[4/3] rounded-xl p-5 text-white shadow-lg`}
          intensity={0.4}
        >
          <div className="flex h-full flex-col justify-between">
            <p className="text-lg font-semibold">{c.name}</p>
            <p className="text-sm text-white/80">
              A flat color with fine grain on top.
            </p>
          </div>
        </Noise>
      ))}
    </div>
  );
}
