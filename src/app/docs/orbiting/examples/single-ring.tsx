"use client";

import { OrbitingSkills, type OrbitingSkill } from "../orbiting";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const skills: OrbitingSkill[] = [
  { label: "Design", color: "oklch(0.65 0.2 340)", icon: icon("M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.6 7.6") },
  { label: "Performance", color: "oklch(0.75 0.17 80)", icon: icon("M13 2L3 14h9l-1 8 10-12h-9l1-8z") },
  { label: "Security", color: "oklch(0.65 0.18 150)", icon: icon("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z") },
  { label: "Search", color: "oklch(0.65 0.18 250)", icon: icon("M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z") },
  { label: "Data", color: "oklch(0.65 0.2 300)", icon: icon("M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6") },
];

export default function SingleRingExample() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitingSkills
        className="max-w-[340px]"
        label="Team strengths"
        center={<span className="text-sm font-semibold">Sera</span>}
        rings={[{ skills, size: 72, duration: 28 }]}
      />
    </div>
  );
}
