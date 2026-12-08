"use client";

import { Team, TeamGrid, TeamHeader, TeamMember } from "../teammember";

const people = [
  { name: "Zane Whitaker", role: "Founder & CEO", image: "https://i.pinimg.com/1200x/08/a2/41/08a2413b771b729a9f9df20fa97be52a.jpg" },
  { name: "Olivia Chen", role: "Lead Developer", image: "https://i.pinimg.com/736x/57/3c/80/573c80967c9429d0ed0ce32701f85b70.jpg" },
  { name: "Benjamin Carter", role: "UX Designer", image: "https://i.pinimg.com/736x/b0/c4/21/b0c421e77cf563962026ade82c90dd5b.jpg" },
];

export default function TeamOverlay() {
  return (
    <Team>
      <TeamHeader as="div" title="Leadership" description="The text sits on a dark gradient, so it stays readable on any photo." />
      <TeamGrid columns={3}>
        {people.map((p) => (
          <TeamMember
            key={p.name}
            as="div"
            variant="overlay"
            {...p}
            links={[
              { network: "linkedin", href: "#" },
              { network: "instagram", href: "#" },
              { network: "website", href: "#", label: `${p.name}'s website` },
            ]}
          />
        ))}
      </TeamGrid>
    </Team>
  );
}
