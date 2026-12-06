"use client";

import * as React from "react";
import { FileTree, getFolderIds } from "../filetree";
import { project } from "../filetree-view";

export default function ControlledExample() {
  const [expanded, setExpanded] = React.useState<string[]>(["src"]);
  const [value, setValue] = React.useState<string | null>("src/App.tsx");

  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
        <p className="truncate font-mono text-xs text-muted-foreground">{value ?? "No file selected"}</p>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setExpanded(getFolderIds(project))}
            className="rounded-md border border-border px-2 py-1 text-xs hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={() => setExpanded([])}
            className="rounded-md border border-border px-2 py-1 text-xs hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            Collapse all
          </button>
        </div>
      </div>
      <div className="p-2">
        <FileTree
          nodes={project}
          value={value}
          onValueChange={(id) => setValue(id)}
          expanded={expanded}
          onExpandedChange={setExpanded}
        />
      </div>
    </div>
  );
}
