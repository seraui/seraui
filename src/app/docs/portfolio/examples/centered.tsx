"use client";

import { PortfolioHero } from "../portfolio";

export default function PortfolioCentered() {
  return (
    <PortfolioHero
      headingAs="div"
      layout="centered"
      name="Rose Hartley"
      avatar={{ initials: "RH" }}
      headline={
        <>
          Hi there! I&apos;m <span className="text-primary">Rose</span>, a front-end developer
        </>
      }
      description="I craft dynamic, user-friendly websites and apps, with a focus on React and Next.js."
      primaryAction={{ label: "Email me", href: "mailto:hello@example.com" }}
      socials={[
        { label: "GitHub", href: "https://github.com", icon: "github" },
        { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
        { label: "Email", href: "mailto:hello@example.com", icon: "mail" },
      ]}
    />
  );
}
