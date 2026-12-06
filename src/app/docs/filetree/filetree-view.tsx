"use client";

import { FileTree, type FileTreeNode } from "./filetree";

export const project: FileTreeNode[] = [
  {
    name: "public",
    children: [{ name: "index.html" }, { name: "favicon.ico" }, { name: "logo.svg" }],
  },
  {
    name: "src",
    children: [
      {
        name: "components",
        children: [{ name: "Button.tsx" }, { name: "Modal.tsx" }, { name: "index.ts" }],
      },
      { name: "hooks", children: [{ name: "useFetch.ts" }] },
      { name: "App.tsx" },
      { name: "main.tsx" },
      { name: "styles.css" },
    ],
  },
  { name: "package.json" },
  { name: "README.md" },
];

export default function FileTreeView() {
  return (
    <div className="mx-auto w-full max-w-xs rounded-xl border border-border bg-card p-2 shadow-sm">
      <FileTree nodes={project} defaultExpanded={["src", "src/components"]} defaultValue="src/App.tsx" />
    </div>
  );
}
