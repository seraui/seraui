"use client";

import { RandomTextReveal } from "../randomtextreveal";

const items = ["Home", "Projects", "About", "Contact"];

export default function MenuExample() {
  return (
    <nav aria-label="Example" className="flex w-full justify-center gap-8 p-8">
      {items.map((item) => (
        <a
          key={item}
          href="#"
          onClick={(e) => e.preventDefault()}
          className="rounded-sm text-lg font-medium uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <RandomTextReveal text={item} duration={500} tabIndex={-1} className="[&]:cursor-pointer" />
        </a>
      ))}
    </nav>
  );
}
