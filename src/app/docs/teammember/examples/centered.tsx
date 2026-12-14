"use client";

import { Team, TeamGrid, TeamHeader, TeamMember } from "../teammember";

const people = [
  { name: "Sophia Monic", role: "Product Manager", image: "https://i.pinimg.com/736x/81/d6/b1/81d6b158728f5fc97ca6e0a025fefee0.jpg" },
  { name: "James Miller", role: "Marketing Lead", image: "https://i.pinimg.com/736x/9f/46/74/9f4674ca9c17330ab419c1b2f5951d9a.jpg" },
  { name: "Ava Rodriguez", role: "Data Scientist", image: "https://i.pinimg.com/736x/ce/31/42/ce3142d7a968fff3aecd0100572a5e8b.jpg" },
  { name: "Lucas Garcia", role: "Backend Engineer", image: "https://i.pinimg.com/736x/79/63/a5/7963a5246188d408b8f28961a0cf2b90.jpg" },
  { name: "Mia Martinez", role: "Frontend Developer", image: "https://i.pinimg.com/736x/8e/c1/f8/8ec1f80db272047cedf4c20263114387.jpg" },
  { name: "Harshita Patel", role: "People Operations", image: "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg" },
  { name: "Henry Wilson", role: "DevOps Engineer" },
  { name: "Eleanor Morales", role: "HR Manager" },
];

export default function TeamCentered() {
  return (
    <Team>
      <TeamHeader as="div" title="The people behind it" description="Round photos, no boxes. Without a photo you get coloured initials." />
      <TeamGrid columns={4}>
        {people.map((p) => (
          <TeamMember key={p.name} as="div" variant="centered" {...p} />
        ))}
      </TeamGrid>
    </Team>
  );
}
