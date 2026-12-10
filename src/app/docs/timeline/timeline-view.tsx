"use client";

import { Timeline, type TimelineItem } from "./timeline";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const code = icon(<><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>);
const brush = icon(<path d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />);

const experience: TimelineItem[] = [
  {
    id: "senior",
    title: "Senior Frontend Developer",
    subtitle: "Full-time",
    date: "10.2022 — Present",
    icon: code,
    status: "current",
    details: [
      "Lead development of complex React applications with TypeScript.",
      "Architect scalable frontend solutions using Next.js and modern tooling.",
      "Mentor junior developers and run code reviews.",
    ],
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    id: "design",
    title: "UI Design Lead",
    subtitle: "Full-time",
    date: "10.2022 — 12.2025",
    icon: brush,
    status: "completed",
    details: [
      "Keep UI and UX consistent across products.",
      "Define a cohesive visual style for the company.",
    ],
    tags: ["UI/UX", "Figma"],
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    subtitle: "Full-time",
    date: "03.2021 — 09.2022",
    icon: code,
    status: "completed",
    details: [
      "Built responsive web applications with React and Vue.",
      "Turned Figma mockups into pixel-perfect interfaces.",
    ],
    tags: ["React", "Vue", "CSS"],
  },
];

export default function TimelineView() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <Timeline variant="minimal" items={experience} expandable defaultExpanded={["senior"]} aria-label="Work experience" />
    </div>
  );
}
