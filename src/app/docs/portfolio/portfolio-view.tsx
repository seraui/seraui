"use client";

import { PortfolioHero } from "./portfolio";

const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "40", label: "Projects shipped" },
  { value: "12", label: "Happy clients" },
];

export default function PortfolioView() {
  return (
    <PortfolioHero
      headingAs="div"
      name="Zane Whitaker"
      badge="Open to work"
      role="Frontend Developer"
      description="I build fast, accessible interfaces with React and Tailwind CSS, and care about the details people feel but don't notice."
      tags={["React", "Next.js", "TypeScript"]}
      primaryAction={{ label: "Let's talk", href: "#contact" }}
      secondaryAction={{ label: "View work", href: "#work" }}
      socials={[
        { label: "GitHub", href: "https://github.com", icon: "github" },
        { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
        { label: "X", href: "https://x.com", icon: "x" },
      ]}
      aside={
        <div className="rounded-xl border bg-background p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-linear-to-b from-brand-400 to-brand-500 text-lg font-semibold text-white">
              ZW
            </span>
            <div>
              <p className="font-semibold text-title">Zane Whitaker</p>
              <p className="text-sm text-muted-foreground">Dhaka, Bangladesh</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-3 border-t pt-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-2xl font-semibold text-title">{s.value}</dd>
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      }
    />
  );
}
