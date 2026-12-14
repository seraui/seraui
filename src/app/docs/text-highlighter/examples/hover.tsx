"use client";

import { TextHighlighter } from "../text-highlighter";

export default function HoverExample() {
  return (
    <p className="p-8 text-center text-xl text-foreground">
      Hover{" "}
      <TextHighlighter trigger="hover" duration={400} highlightClassName="rounded px-1">
        this phrase
      </TextHighlighter>{" "}
      to highlight it.
    </p>
  );
}
