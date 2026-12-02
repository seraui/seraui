"use client";

import { CodeProfileCard } from "../codeprofile";

const project = {
  name: "sera-ui",
  version: "2.0.0",
  private: false,
  license: "MIT",
  keywords: ["react", "tailwind", "components"],
};

export default function CodeProfileCustom() {
  return (
    <CodeProfileCard
      data={project}
      variableName="pkg"
      fileName="package.js"
      itemsPerLine={3}
    />
  );
}
