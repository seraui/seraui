"use client";

import { PatternGallery } from "./pattern";
import { gridPatterns } from "./patterns";

export default function PatternView() {
  return <PatternGallery patterns={gridPatterns} />;
}
