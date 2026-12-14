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
  HeroMedia,
  HeroTitle,
} from "../hero";

export default function HeroAurora() {
  return (
    <Hero layout="center" size="lg" animate>
      <HeroBackground variant="aurora" />
      <HeroContent>
        <HeroBadge asChild dot>
          <a href="#">Read the launch post</a>
        </HeroBadge>
        <HeroTitle as="div" className="sm:text-6xl lg:text-7xl">
          Ideas deserve a <HeroHighlight>great first page</HeroHighlight>
        </HeroTitle>
        <HeroDescription>
          Each part fades in on its own, and it all stays still for people who prefer less motion.
        </HeroDescription>
        <HeroActions>
          <HeroButton size="lg" href="#">
            Try it now
            <HeroArrow />
          </HeroButton>
        </HeroActions>
      </HeroContent>
      <HeroMedia chrome>
        <div className="grid gap-3 p-5 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="space-y-2 rounded-lg border bg-background p-4">
              <div className="h-3 w-1/3 rounded bg-muted" />
              <div className="h-3 w-full rounded bg-muted" />
              <div className="h-3 w-2/3 rounded bg-muted" />
            </div>
          ))}
        </div>
      </HeroMedia>
    </Hero>
  );
}
