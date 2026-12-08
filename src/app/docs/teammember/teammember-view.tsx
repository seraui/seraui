"use client";

import { Team, TeamGrid, TeamHeader, TeamMember } from "./teammember";

const people = [
  { name: "Zane Whitaker", role: "Founder & CEO", image: "https://i.pinimg.com/1200x/08/a2/41/08a2413b771b729a9f9df20fa97be52a.jpg", bio: "Started the company to make good tools simple to use." },
  { name: "Emily Jonson", role: "Chief Executive", image: "https://i.pinimg.com/736x/8c/6d/db/8c6ddb5fe6600fcc4b183cb2ee228eb7.jpg", bio: "Keeps the team focused on what customers need." },
  { name: "Olivia Chen", role: "Lead Developer", image: "https://i.pinimg.com/736x/57/3c/80/573c80967c9429d0ed0ce32701f85b70.jpg", bio: "Writes the code that everything else stands on." },
  { name: "Benjamin Carter", role: "UX Designer", image: "https://i.pinimg.com/736x/b0/c4/21/b0c421e77cf563962026ade82c90dd5b.jpg", bio: "Turns rough ideas into clear, friendly screens." },
];

export default function TeamView() {
  return (
    <Team>
      <TeamHeader as="div" title="Meet our team" description="A small group of people who care about the details." />
      <TeamGrid columns={4}>
        {people.map((p) => (
          <TeamMember
            key={p.name}
            as="div"
            {...p}
            links={[
              { network: "linkedin", href: "#" },
              { network: "x", href: "#" },
              { network: "github", href: "#" },
            ]}
          />
        ))}
      </TeamGrid>
    </Team>
  );
}
