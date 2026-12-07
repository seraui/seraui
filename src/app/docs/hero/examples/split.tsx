"use client";

import {
  Hero,
  HeroActions,
  HeroBackground,
  HeroBadge,
  HeroButton,
  HeroContent,
  HeroDescription,
  HeroHighlight,
  HeroMedia,
  HeroPlay,
  HeroTitle,
} from "../hero";

const bars = [38, 62, 45, 80, 58, 92, 70];

export default function HeroSplit() {
  return (
    <Hero layout="split" size="md">
      <HeroBackground variant="glow" />
      <HeroContent>
        <HeroBadge>New: team workspaces</HeroBadge>
        <HeroTitle as="div" className="lg:text-5xl">
          Turn your data into <HeroHighlight>software</HeroHighlight>
        </HeroTitle>
        <HeroDescription>
          Build portals, dashboards and internal tools from your spreadsheets. From idea to launch in minutes, not months.
        </HeroDescription>
        <HeroActions>
          <HeroButton size="lg" href="#">
            Start free
          </HeroButton>
          <HeroButton size="lg" variant="secondary" href="#">
            <HeroPlay />
            Watch demo
          </HeroButton>
        </HeroActions>
      </HeroContent>

      <HeroMedia chrome>
        <div className="grid gap-4 p-5">
          <div className="grid grid-cols-3 gap-3">
            {["Revenue", "Orders", "Users"].map((label, i) => (
              <div key={label} className="rounded-lg border bg-background p-3">
                <div className="text-xs text-muted-foreground">{label}</div>
                <div className="text-lg font-semibold">{["$48k", "1,204", "8,930"][i]}</div>
              </div>
            ))}
          </div>
          <div className="flex h-36 items-end gap-2 rounded-lg border bg-background p-3" role="img" aria-label="Example bar chart">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-primary/80" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </HeroMedia>
    </Hero>
  );
}
