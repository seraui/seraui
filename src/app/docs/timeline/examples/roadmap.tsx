"use client";

import { Timeline, type TimelineItem } from "../timeline";

const roadmap: TimelineItem[] = [
  { title: "Design system", date: "Q1", status: "completed", description: "Tokens, components and docs shipped." },
  {
    title: "Public beta",
    date: "Q2",
    status: "current",
    description: "Invite-only testing is running now.",
    details: ["Onboarding flow", "Feedback widget", "Usage analytics"],
  },
  { title: "General availability", date: "Q3", status: "upcoming", description: "Open signups and paid plans." },
  { title: "Mobile apps", date: "Q4", status: "upcoming", description: "iOS and Android releases." },
];

export default function RoadmapExample() {
  return (
    <div className="mx-auto w-full max-w-xl p-4 sm:p-6">
      <Timeline items={roadmap} aria-label="Product roadmap" />
    </div>
  );
}
