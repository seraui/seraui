"use client";

import { TextHighlighter } from "./text-highlighter";

export default function TextHighlighterView() {
  return (
    <div className="mx-auto max-w-2xl p-6 text-center text-foreground">
      <p className="text-3xl font-light leading-snug md:text-4xl">
        Welcome to{" "}
        <TextHighlighter direction="rtl" highlightClassName="rounded-md px-1" className="font-semibold">
          Sera UI
        </TextHighlighter>
      </p>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        Build{" "}
        <TextHighlighter delay={200} highlightClassName="rounded px-1 text-foreground">
          modern, responsive, and customizable
        </TextHighlighter>{" "}
        interfaces with <TextHighlighter delay={500} variant="marker" highlightClassName="px-0.5 text-foreground">Tailwind CSS</TextHighlighter>,
        simple code and <TextHighlighter delay={800} variant="underline" color="var(--primary)" highlightClassName="text-foreground">no extra dependencies</TextHighlighter>.
      </p>
    </div>
  );
}
