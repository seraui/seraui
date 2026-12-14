"use client";

import { OrbitingSkills, type OrbitingSkill } from "../orbiting";

const mk = (label: string): OrbitingSkill => ({
  label,
  icon: <span className="text-[min(3.2cqw,0.9rem)] font-bold">{label.slice(0, 2)}</span>,
});

export default function StaticExample() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitingSkills
        className="max-w-[360px]"
        showTracks={false}
        pauseOnHover={false}
        rings={[
          { skills: ["Go", "Rust", "Zig", "C++"].map(mk), size: 55, duration: 40, reverse: true },
          { skills: ["Python", "Ruby", "PHP", "Java", "Kotlin", "Swift"].map(mk), size: 90, duration: 60, startAngle: -60 },
        ]}
        center={<span className="text-xs font-semibold">Langs</span>}
      />
    </div>
  );
}
