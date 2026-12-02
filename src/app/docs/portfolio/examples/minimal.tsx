"use client";

import { PortfolioHero } from "../portfolio";

export default function PortfolioMinimal() {
  return (
    <PortfolioHero
      headingAs="div"
      layout="centered"
      name="Alex Rivera"
      animate={false}
      headline="Crafting digital experiences"
      description="A web designer making modern, responsive and friendly websites."
      primaryAction={{ label: "Let's talk", href: "#" }}
    />
  );
}
