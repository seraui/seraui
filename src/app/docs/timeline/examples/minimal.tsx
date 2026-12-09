"use client";

import { Timeline, type TimelineItem } from "../timeline";

const releases: TimelineItem[] = [
  { title: "v2.0 released", date: "Dec 4, 2026", status: "completed", description: "New theming engine and faster builds." },
  { title: "Dark mode refresh", date: "Nov 18, 2026", status: "completed", description: "Softer surfaces and better contrast." },
  { title: "Plugin API", date: "Jan 2027", status: "current", description: "Early access for partners." },
  { title: "Marketplace", date: "Spring 2027", status: "upcoming", description: "Share and sell your own components." },
];

export default function MinimalExample() {
  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6">
      <Timeline variant="minimal" items={releases} aria-label="Release notes" />
    </div>
  );
}
