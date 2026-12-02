"use client";

import { OrbitingSkills, type OrbitingSkill } from "./orbiting";

function Badge({ text, bg, fg }: { text: string; bg: string; fg: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <rect width="24" height="24" rx="5" fill={bg} />
      <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={fg} fontFamily="ui-sans-serif, system-ui">
        {text}
      </text>
    </svg>
  );
}

const inner: OrbitingSkill[] = [
  { label: "HTML", icon: <Badge text="H" bg="#E34F26" fg="#fff" /> },
  { label: "CSS", icon: <Badge text="C" bg="#1572B6" fg="#fff" /> },
  { label: "JavaScript", icon: <Badge text="JS" bg="#F7DF1E" fg="#222" /> },
];

const outer: OrbitingSkill[] = [
  {
    label: "React",
    color: "#61DAFB",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10.5" ry="4" />
        <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  { label: "Node.js", icon: <Badge text="N" bg="#339933" fg="#fff" /> },
  {
    label: "Tailwind CSS",
    color: "#06B6D4",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
      </svg>
    ),
  },
  { label: "TypeScript", icon: <Badge text="TS" bg="#3178C6" fg="#fff" /> },
];

export default function OrbitingSkillsView() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitingSkills
        center={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        }
        rings={[
          { skills: inner, duration: 22 },
          { skills: outer, duration: 34, reverse: true },
        ]}
      />
    </div>
  );
}
