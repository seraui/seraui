"use client";

import {
  Hero,
  HeroActions,
  HeroArrow,
  HeroBackground,
  HeroButton,
  HeroContent,
  HeroDescription,
  HeroLogos,
  HeroMedia,
  HeroTitle,
} from "../hero";

const Mark = ({ d }: { d: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
    <path d={d} />
  </svg>
);

export default function HeroTrusted() {
  return (
    <Hero layout="split" size="md">
      <HeroBackground variant="rings" />
      <div className="flex flex-col gap-10">
        <HeroContent>
          <HeroTitle as="div" className="lg:text-5xl">
            Payments that just work, everywhere
          </HeroTitle>
          <HeroDescription>
            Accept cards, wallets and bank transfers with one integration, and see every payment in one place.
          </HeroDescription>
          <HeroActions>
            <HeroButton size="lg" href="#">
              Start now
              <HeroArrow />
            </HeroButton>
            <HeroButton size="lg" variant="outline" href="#">
              Talk to sales
            </HeroButton>
          </HeroActions>
        </HeroContent>
        <HeroLogos label="Trusted by teams at">
          <span className="flex items-center gap-2"><Mark d="M12 2 2 22h20L12 2z" />Peak</span>
          <span className="flex items-center gap-2"><Mark d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />Orbit</span>
          <span className="flex items-center gap-2"><Mark d="M3 3h18v18H3z" />Block</span>
        </HeroLogos>
      </div>

      <HeroMedia chrome url="dashboard.example.com">
        <div className="space-y-3 p-5">
          {[["Order #1042", "$129.00", "Paid"], ["Order #1041", "$54.50", "Paid"], ["Order #1040", "$310.00", "Pending"]].map(([a, b, c]) => (
            <div key={a} className="flex items-center justify-between rounded-lg border bg-background px-4 py-3 text-sm">
              <span className="font-medium">{a}</span>
              <span className="text-muted-foreground">{b}</span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{c}</span>
            </div>
          ))}
        </div>
      </HeroMedia>
    </Hero>
  );
}
