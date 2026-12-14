"use client";

import MultiSelect from "../multiselector";

const Dot = ({ c }: { c: string }) => <span className="inline-block size-2.5 rounded-full" style={{ background: c }} />;

const options = [
  { value: "design", label: "Design", description: "UI, UX and branding", group: "Creative", icon: <Dot c="#ec4899" /> },
  { value: "video", label: "Video", description: "Editing and motion", group: "Creative", icon: <Dot c="#f59e0b" /> },
  { value: "frontend", label: "Frontend", description: "React, CSS, accessibility", group: "Engineering", icon: <Dot c="#3b82f6" /> },
  { value: "backend", label: "Backend", description: "APIs and databases", group: "Engineering", icon: <Dot c="#10b981" /> },
  { value: "devops", label: "DevOps", description: "CI, cloud and monitoring", group: "Engineering", icon: <Dot c="#8b5cf6" />, disabled: true },
  { value: "seo", label: "SEO", description: "Search and content", group: "Marketing", icon: <Dot c="#06b6d4" /> },
];

export default function GroupsExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <div className="w-full max-w-sm">
        <MultiSelect options={options} placeholder="Pick your skills..." aria-label="Skills" />
      </div>
    </div>
  );
}
