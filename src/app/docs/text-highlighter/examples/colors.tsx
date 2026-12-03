"use client";

import { TextHighlighter } from "../text-highlighter";

export default function ColorsExample() {
  return (
    <p className="p-8 text-center text-xl leading-9 text-foreground">
      A solid{" "}
      <TextHighlighter trigger="auto" color="#fde047" highlightClassName="rounded px-1 text-black">yellow</TextHighlighter>
      , a{" "}
      <TextHighlighter trigger="auto" delay={300} color="linear-gradient(90deg, #3b82f6, #8b5cf6)" highlightClassName="rounded px-1 text-white">gradient</TextHighlighter>
      , and a{" "}
      <TextHighlighter trigger="auto" delay={600} color="color-mix(in oklab, var(--primary) 30%, transparent)" highlightClassName="rounded px-1">theme tint</TextHighlighter>.
    </p>
  );
}
