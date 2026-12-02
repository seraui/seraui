"use client";

import { CodeProfileCard } from "./codeprofile";

const coder = {
  name: "Zane Whitaker",
  role: "Frontend Developer",
  seniority: "Mid-Level",
  location: "Bangladesh",
  skills: [
    "React", "Next.js", "JavaScript", "TypeScript", "TailwindCSS", "CSS",
    "Figma", "GitHub", "HTML", "Astro", "Node.js", "Express",
  ],
};

export default function CodeProfileView() {
  return <CodeProfileCard data={coder} />;
}
