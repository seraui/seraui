"use client";

import { PatternGallery } from "../pattern";
import { gridPatterns } from "../patterns";

// A small gallery: only gradients, three columns, no search or favourites.
export default function PatternCompact() {
  return <PatternGallery patterns={gridPatterns.filter((p) => p.category === "gradients")} columns={3} searchable={false} categories={false} favorites={false} pageSize={6} />;
}
