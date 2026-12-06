"use client";

import { FancyTabs } from "../tabs-fancy";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const items = [
  {
    id: "plan",
    name: "Plan",
    icon: icon(<><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>),
    content: (
      <ul className="list-disc space-y-1 pl-5">
        <li>Write the goals</li>
        <li>Pick the first milestone</li>
        <li>Share it with the team</li>
      </ul>
    ),
  },
  {
    id: "build",
    name: "Build",
    icon: icon(<><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>),
    content: "Ship in small steps. Each step should be easy to review and easy to undo.",
  },
  {
    id: "launch",
    name: "Launch",
    icon: icon(<><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></>),
    content: "Tell people, watch the numbers, and write down what you learn.",
  },
];

export default function GradientExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <FancyTabs items={items} gradient="from-emerald-500 to-teal-500" />
    </div>
  );
}
