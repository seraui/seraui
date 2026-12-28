import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

const OrbChip = ({ children }: { children: ReactNode }) => (
  <span className="relative isolate overflow-hidden rounded-full bg-[#6a35e0] px-2 py-0.5 text-xs font-semibold text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)]">
    <span aria-hidden="true" className="hero-orb hero-orb-blue" />
    <span aria-hidden="true" className="hero-orb hero-orb-violet" />
    <span aria-hidden="true" className="hero-orb hero-orb-lilac" />
    {/* Darkens the middle, so the label stays readable when the lilac passes. */}
    <span
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(38_12_110/0.5),transparent_80%)]"
    />
    <span className="relative [text-shadow:0_1px_1px_rgb(0_0_0/0.35)]">{children}</span>
  </span>
);

export const NewBadge = () => (
  <Link
    href="/docs/installation"
    className="group relative isolate inline-flex h-8 items-center gap-2 rounded-full border border-foreground/10 bg-background/80 pl-3.5 pr-3 text-xs whitespace-nowrap text-muted-foreground backdrop-blur-md outline-none sm:text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground"
  >
    <span aria-hidden="true" className="hero-halo" />
    <span aria-hidden="true" className="hero-beam" />
    Free & Open Source
    <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />
    Works with shadcn CLI
    <ArrowRight
      aria-hidden="true"
      className="size-3.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
    />
  </Link>
);

// Example of new component href
// export const NewBadge = () => (
//   <Link
//     href="/docs/ai"
//     className="group relative isolate inline-flex h-8 items-center gap-2 rounded-full border border-foreground/10 bg-background/80 pl-1 pr-3 text-sm text-muted-foreground backdrop-blur-md outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground"
//   >
//     <span aria-hidden="true" className="hero-halo" />
//     <span aria-hidden="true" className="hero-beam" />
//     <OrbChip>New</OrbChip>
//     Set up your AI assistant
//     <ArrowRight
//       aria-hidden="true"
//       className="size-3.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
//     />
//   </Link>
// );
