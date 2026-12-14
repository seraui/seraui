"use client";

import FallingGlitch from "../falling-glitch";

export default function MatrixExample() {
  return (
    <div className="w-full p-4">
      <FallingGlitch
        className="h-56 rounded-xl border"
        colors={["#00ff66", "#00cc55", "#009944"]}
        characters="01"
        background="#020a05"
        fontSize={16}
        fallSpeed={1.6}
        glitchIntensity={0.02}
      >
        <p className="rounded-md bg-black/60 px-4 py-2 font-mono text-lg text-green-400">wake up, neo</p>
      </FallingGlitch>
    </div>
  );
}
