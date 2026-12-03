"use client";

import { TextHighlighter, type HighlightDirection } from "../text-highlighter";

const directions: HighlightDirection[] = ["ltr", "rtl", "ttb", "btt"];

export default function DirectionsExample() {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-8 text-lg text-foreground">
      {directions.map((d) => (
        <TextHighlighter key={d} trigger="auto" direction={d} duration={1200} highlightClassName="rounded px-2 py-0.5">
          {d}
        </TextHighlighter>
      ))}
    </div>
  );
}
