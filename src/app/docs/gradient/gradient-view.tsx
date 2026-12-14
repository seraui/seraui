"use client";

import Gradient from "./gradient";

export default function GradientView() {
  return (
    <div className="flex w-full justify-center p-6">
      <Gradient className="w-full max-w-md">
        <div className="rounded-[10px] bg-slate-950 p-8 text-center text-white">
          <span className="bg-gradient-to-br from-[#ff2975] from-35% to-[#00fff1] bg-clip-text text-5xl font-bold leading-none tracking-tighter text-transparent">
            Neon Gradient Card
          </span>
        </div>
      </Gradient>
    </div>
  );
}
