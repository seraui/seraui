"use client";

import { Noise } from "../noise";

export default function AnimatedHero() {
  return (
    <div className="w-full p-4">
      <Noise
        animated
        grainSize={1.5}
        intensity={0.5}
        className="rounded-2xl bg-linear-to-br from-fuchsia-600 via-purple-700 to-indigo-800"
      >
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center text-white">
          <p className="text-3xl font-bold tracking-tight">Film grain, in motion</p>
          <p className="max-w-md text-sm text-white/80">
            The grain shifts a few times a second. It stops for people who
            prefer reduced motion.
          </p>
        </div>
      </Noise>
    </div>
  );
}
