import { FileTree } from "../filetree";

const nodes = [
  { name: "app", children: [{ name: "layout.tsx" }, { name: "page.tsx" }, { name: "globals.css" }] },
  { name: "next.config.ts" },
  { name: "package.json" },
];

export default function SmallExample() {
  return (
    <div className="mx-auto w-full max-w-[14rem] rounded-lg border border-border bg-card p-1.5">
      <FileTree nodes={nodes} size="sm" showGuides={false} defaultExpanded={["app"]} label="Project files" />
    </div>
  );
}
