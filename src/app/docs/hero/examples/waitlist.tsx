"use client";

import {
  Hero,
  HeroAvatars,
  HeroBackground,
  HeroBadge,
  HeroContent,
  HeroDescription,
  HeroForm,
  HeroHighlight,
  HeroTitle,
} from "../hero";

export default function HeroWaitlist() {
  return (
    <Hero layout="center" size="lg">
      <HeroBackground variant="spotlight" />
      <HeroContent>
        <HeroBadge dot>Early access opens in May</HeroBadge>
        <HeroTitle as="div">
          Be the first to try the <HeroHighlight>new way</HeroHighlight> to plan
        </HeroTitle>
        <HeroDescription>Leave your email and we will send you an invite. No spam, and you can leave any time.</HeroDescription>
        <HeroForm
          note="Free during early access."
          onSubmit={() => new Promise<void>((resolve) => setTimeout(resolve, 900))}
        />
        <HeroAvatars people={["Ana", "Ben", "Chen", "Dara", "Eli"]}>Joined by 2,400+ makers</HeroAvatars>
      </HeroContent>
    </Hero>
  );
}
