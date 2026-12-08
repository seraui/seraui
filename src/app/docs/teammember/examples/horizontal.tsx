"use client";

import { Team, TeamGrid, TeamHeader, TeamMember } from "../teammember";

const people = [
  { name: "Emily Jonson", role: "Chief Executive", image: "https://i.pinimg.com/736x/8c/6d/db/8c6ddb5fe6600fcc4b183cb2ee228eb7.jpg", bio: "Sets the direction and keeps the team on it." },
  { name: "Lucas Garcia", role: "Backend Engineer", image: "https://i.pinimg.com/736x/79/63/a5/7963a5246188d408b8f28961a0cf2b90.jpg", bio: "Builds fast, boring, reliable services." },
  { name: "Mia Martinez", role: "Frontend Developer", image: "https://i.pinimg.com/736x/8e/c1/f8/8ec1f80db272047cedf4c20263114387.jpg", bio: "Cares about every pixel and every keystroke." },
  { name: "Henry Wilson", role: "DevOps Engineer", bio: "Makes sure releases are calm." },
];

export default function TeamHorizontal() {
  return (
    <Team>
      <TeamHeader as="div" title="Our team" description="A compact list with a short text, good for an about page." />
      <TeamGrid columns={2}>
        {people.map((p) => (
          <TeamMember key={p.name} as="div" variant="horizontal" {...p} links={[{ network: "linkedin", href: "#" }, { network: "github", href: "#" }]} />
        ))}
      </TeamGrid>
    </Team>
  );
}
