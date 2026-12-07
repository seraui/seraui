"use client";

import {
  Hero,
  HeroActions,
  HeroArrow,
  HeroBackground,
  HeroBadge,
  HeroButton,
  HeroContent,
  HeroDescription,
  HeroHighlight,
  HeroStats,
  HeroTitle,
} from "./hero";

export default function HeroView() {
  return (
    <Hero layout="center" size="md">
      <HeroBackground variant="grid" />
      <HeroContent>
        <HeroBadge dot>
          <span>Version 2.0 is out</span>
        </HeroBadge>
        <HeroTitle as="div">
          Build your product <HeroHighlight>ten times faster</HeroHighlight>
        </HeroTitle>
        <HeroDescription>
          Ready-made sections, clean code and your own theme. Copy what you need, change what you want and ship by the weekend.
        </HeroDescription>
        <HeroActions>
          <HeroButton size="lg" href="#">
            Get started
            <HeroArrow />
          </HeroButton>
          <HeroButton size="lg" variant="outline" href="#">
            Read the docs
          </HeroButton>
        </HeroActions>
        <HeroStats
          className="mt-6"
          items={[
            { value: "12k+", label: "Developers" },
            { value: "80+", label: "Components" },
            { value: "99.9%", label: "Uptime" },
          ]}
        />
      </HeroContent>
    </Hero>
  );
}
