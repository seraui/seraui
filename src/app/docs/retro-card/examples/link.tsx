"use client";

import { RetroCard, RetroCardContent, RetroCardTitle, RetroCardDescription } from "../retro-card";

const items = [
  { title: "Docs", text: "Read the guides.", accent: "blue", href: "#docs" },
  { title: "Changelog", text: "See what is new.", accent: "purple", href: "#changelog" },
] as const;

export default function LinkExample() {
  return (
    <div className="grid w-full items-start gap-8 p-8 sm:grid-cols-2">
      {items.map((it) => (
        <RetroCard key={it.title} asChild interactive accent={it.accent}>
          <a href={it.href}>
            <RetroCardContent>
              <RetroCardTitle>{it.title} →</RetroCardTitle>
              <RetroCardDescription>{it.text}</RetroCardDescription>
            </RetroCardContent>
          </a>
        </RetroCard>
      ))}
    </div>
  );
}
