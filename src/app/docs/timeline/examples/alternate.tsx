"use client";

import { Timeline, type TimelineItem } from "../timeline";

const history: TimelineItem[] = [
  { title: "Company founded", date: "2019", description: "Three friends start building developer tools from a garage." },
  { title: "First product launch", date: "2020", description: "The first release reaches 10,000 users in three months." },
  { title: "Series A", date: "2022", description: "Raised funding to grow the team and open a second office." },
  { title: "Global expansion", date: "2024", description: "Customers in 40 countries and a fully remote team." },
];

export default function AlternateExample() {
  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6">
      <Timeline layout="alternate" items={history} aria-label="Company history" />
    </div>
  );
}
