"use client";

import {
  Hero,
  HeroActions,
  HeroArrow,
  HeroBackground,
  HeroButton,
  HeroContent,
  HeroDescription,
  HeroTitle,
} from "../hero";

export default function HeroMinimal() {
  return (
    <Hero layout="left" size="sm">
      <HeroBackground variant="dots" />
      <HeroContent>
        <HeroTitle as="div" className="text-3xl sm:text-4xl lg:text-5xl">
          Simple tools for people who like things simple.
        </HeroTitle>
        <HeroDescription>One headline, one sentence and one button. Nothing else to read.</HeroDescription>
        <HeroActions>
          <HeroButton href="#">
            Get started
            <HeroArrow />
          </HeroButton>
        </HeroActions>
      </HeroContent>
    </Hero>
  );
}
