"use client";

import { CodeProfileCard } from "../../codeprofile/codeprofile";
import { PortfolioHero } from "../portfolio";

export default function PortfolioWithCodeCard() {
  return (
    <PortfolioHero
      headingAs="div"
      name="Zane Whitaker"
      badge="Welcome to my universe"
      headline={
        <>
          Hello, I&apos;m <span className="text-primary">Zane</span> Whitaker
        </>
      }
      tags={["Learning MARN Stack", "Clean Code", "Innovation"]}
      description="JavaScript lover. Crafting interfaces that feel simple."
      primaryAction={{ label: "Get in touch", href: "#" }}
      aside={
        <CodeProfileCard
          data={{ name: "Zane Whitaker", role: "Frontend Developer", location: "Bangladesh", skills: ["React", "Next.js", "TypeScript"] }}
          itemsPerLine={2}
          statusBar={false}
        />
      }
    />
  );
}
