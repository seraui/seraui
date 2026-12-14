"use client";

import * as React from "react";
import { FileTree, type FileTreeNode } from "../filetree";
import { project } from "../filetree-view";

// Keeps files whose name matches, and the folders that lead to them.
function filter(nodes: FileTreeNode[], q: string): FileTreeNode[] {
  return nodes.flatMap((n) => {
    if (!n.children) return n.name.toLowerCase().includes(q) ? [n] : [];
    const kids = filter(n.children, q);
    return kids.length ? [{ ...n, children: kids }] : [];
  });
}

export default function FilterExample() {
  const [query, setQuery] = React.useState("");
  const q = query.trim().toLowerCase();
  const nodes = React.useMemo(() => (q ? filter(project, q) : project), [q]);

  return (
    <div className="mx-auto w-full max-w-xs rounded-xl border border-border bg-card p-2 shadow-sm">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter files"
        aria-label="Filter files"
        className="mb-2 w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      />
      {nodes.length ? (
        // A new key re-opens every folder each time the filter changes.
        <FileTree key={q} nodes={nodes} defaultExpanded={q ? "all" : ["src"]} />
      ) : (
        <p className="px-2 py-3 text-sm text-muted-foreground">No files match.</p>
      )}
    </div>
  );
}
