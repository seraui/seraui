"use client";

import { CodeProfileCard } from "../codeprofile";

const team = [
  { name: "Mahmud Rahman", role: "Full-stack Developer", skills: ["React", "Node.js", "MongoDB"] },
  { name: "Alex Rivera", role: "Backend Engineer", skills: ["Go", "PostgreSQL", "Docker"] },
];

export default function CodeProfileTeam() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      {team.map((member) => (
        <CodeProfileCard
          key={member.name}
          data={member}
          variableName="dev"
          fileName={`${member.name.split(" ")[0].toLowerCase()}.js`}
          itemsPerLine={3}
          statusBar={false}
        />
      ))}
    </div>
  );
}
