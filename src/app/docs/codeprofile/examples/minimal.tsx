"use client";

import { CodeProfileCard } from "../codeprofile";

const me = {
  name: "Sarah Chen",
  role: "Product Designer",
  available: true,
  hourlyRate: 85,
  tools: ["Figma", "Framer", "Notion"],
};

export default function CodeProfileMinimal() {
  return (
    <CodeProfileCard
      data={me}
      variableName="designer"
      fileName="designer.ts"
      language="TypeScript"
      windowControls={false}
      lineNumbers={false}
      statusBar={false}
    />
  );
}
