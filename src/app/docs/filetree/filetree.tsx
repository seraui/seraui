"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FileTreeNode {
  /** Unique id. Defaults to the path, such as `src/App.tsx`. */
  id?: string;
  name: string;
  /** Pass an array (even an empty one) to make this node a folder. */
  children?: FileTreeNode[];
  /** Replaces the icon picked from the file name. */
  icon?: React.ReactNode;
}

export interface FileTreeProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect"> {
  nodes: FileTreeNode[];
  /** Selected file id (controlled). */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string, node: FileTreeNode) => void;
  /** Ids of open folders (controlled). */
  expanded?: string[];
  /** Folders open at the start. Use `"all"` to open every folder. */
  defaultExpanded?: string[] | "all";
  onExpandedChange?: (ids: string[]) => void;
  /** Vertical guide lines next to open folders. */
  showGuides?: boolean;
  size?: "sm" | "md";
  /** Accessible name of the tree. */
  label?: string;
}

interface Item {
  id: string;
  node: FileTreeNode;
  depth: number;
  parent: string | null;
  folder: boolean;
  children: Item[];
}

function build(nodes: FileTreeNode[], depth = 0, parent: string | null = null, prefix = ""): Item[] {
  return nodes.map((node) => {
    const id = node.id ?? prefix + node.name;
    return {
      id,
      node,
      depth,
      parent,
      folder: node.children !== undefined,
      children: node.children ? build(node.children, depth + 1, id, `${id}/`) : [],
    };
  });
}

/** Returns the id of every folder, handy for an expand-all button. */
export function getFolderIds(nodes: FileTreeNode[]): string[] {
  const out: string[] = [];
  const walk = (items: Item[]) =>
    items.forEach((it) => {
      if (it.folder) {
        out.push(it.id);
        walk(it.children);
      }
    });
  walk(build(nodes));
  return out;
}

// ---------------------------------------------------------------------------
// Icons

function Badge({ bg, fg = "#fff", label }: { bg: string; fg?: string; label: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
      <rect width="16" height="16" rx="3.5" fill={bg} />
      <text
        x="8"
        y="11.2"
        textAnchor="middle"
        fontSize={label.length > 2 ? 5.6 : 7}
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fill={fg}
      >
        {label}
      </text>
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function GenericFile() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" {...stroke}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

function ImageFile() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-emerald-500" {...stroke}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 18 5-5 4 4 3-3 4.5 4.5" />
    </svg>
  );
}

function ReactFile() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-cyan-500" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
    </svg>
  );
}

function FolderGlyph({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0 text-amber-500"
      fill="currentColor"
      fillOpacity={open ? 0.28 : 0.16}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M3 8.5V7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v1.5M3.6 19h14.8a2 2 0 0 0 1.9-1.4l1.5-6a1.5 1.5 0 0 0-1.5-1.9H6.2a2 2 0 0 0-1.9 1.4L2.7 17.5A1.5 1.5 0 0 0 3.6 19Z" />
      ) : (
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      )}
    </svg>
  );
}

function fileIcon(name: string): React.ReactNode {
  const lower = name.toLowerCase();
  const ext = lower.includes(".") ? lower.split(".").pop()! : "";
  switch (ext) {
    case "jsx":
    case "tsx":
      return <ReactFile />;
    case "js":
    case "mjs":
    case "cjs":
      return <Badge bg="#f7df1e" fg="#111" label="JS" />;
    case "ts":
      return <Badge bg="#3178c6" label="TS" />;
    case "json":
      return <Badge bg="#f59e0b" fg="#111" label="{}" />;
    case "html":
      return <Badge bg="#e44d26" label="<>" />;
    case "css":
    case "scss":
      return <Badge bg="#2965f1" label="#" />;
    case "md":
    case "mdx":
      return <Badge bg="#64748b" label="MD" />;
    case "png":
    case "jpg":
    case "jpeg":
    case "gif":
    case "webp":
    case "svg":
    case "ico":
      return <ImageFile />;
    default:
      return <GenericFile />;
  }
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none",
        open && "rotate-90"
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 5 5 5-5 5" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Tree

interface TreeContext {
  open: Set<string>;
  selected: string | null;
  tabId: string | null;
  guides: boolean;
  size: "sm" | "md";
  indent: number;
  activate: (item: Item) => void;
}

const Ctx = React.createContext<TreeContext | null>(null);

function Branch({ items }: { items: Item[] }) {
  return (
    <>
      {items.map((item, i) => (
        <TreeItem key={item.id} item={item} index={i} count={items.length} />
      ))}
    </>
  );
}

function TreeItem({ item, index, count }: { item: Item; index: number; count: number }) {
  const ctx = React.useContext(Ctx)!;
  const { open, selected, tabId, guides, size, indent, activate } = ctx;
  const isOpen = item.folder && open.has(item.id);
  const isSelected = !item.folder && selected === item.id;

  return (
    <div
      role="treeitem"
      aria-level={item.depth + 1}
      aria-posinset={index + 1}
      aria-setsize={count}
      aria-expanded={item.folder ? isOpen : undefined}
      aria-selected={item.folder ? undefined : isSelected}
      data-tree-id={item.id}
      tabIndex={tabId === item.id ? 0 : -1}
      className="outline-none [&:focus-visible>[data-row]]:ring-2 [&:focus-visible>[data-row]]:ring-ring/50"
    >
      <div
        data-row
        data-selected={isSelected || undefined}
        onClick={() => activate(item)}
        style={{ paddingLeft: item.depth * indent + 6 }}
        className={cn(
          "relative flex cursor-pointer select-none items-center gap-1.5 rounded-md pr-2 transition-colors duration-150 ease-out active:bg-accent motion-reduce:transition-none",
          size === "sm" ? "py-1 text-[13px]" : "py-1.5 text-sm",
          isSelected
            ? "bg-accent font-medium text-accent-foreground before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-primary"
            : "text-foreground/80 hover:bg-accent/60 hover:text-foreground"
        )}
      >
        {item.folder ? <Chevron open={isOpen} /> : <span className="size-4 shrink-0" aria-hidden="true" />}
        {item.node.icon ?? (item.folder ? <FolderGlyph open={isOpen} /> : fileIcon(item.node.name))}
        <span className="truncate">{item.node.name}</span>
      </div>

      {item.folder && (
        <div
          role="group"
          className={cn(
            "relative grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none",
            isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          )}
        >
          {guides && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0.5 w-px bg-border"
              style={{ left: item.depth * indent + 13.5 }}
            />
          )}
          <div className="min-h-0 overflow-hidden">
            <Branch items={item.children} />
          </div>
        </div>
      )}
    </div>
  );
}

function useControllable<T>(value: T | undefined, initial: T | (() => T), onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState<T>(initial);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = React.useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange]
  );
  return [current, set] as const;
}

function FileTree({
  nodes,
  value,
  defaultValue = null,
  onValueChange,
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  showGuides = true,
  size = "md",
  label = "File tree",
  className,
  onKeyDown,
  onFocus,
  ...props
}: FileTreeProps) {
  const roots = React.useMemo(() => build(nodes), [nodes]);
  const byId = React.useMemo(() => {
    const map = new Map<string, Item>();
    const walk = (items: Item[]) =>
      items.forEach((it) => {
        map.set(it.id, it);
        walk(it.children);
      });
    walk(roots);
    return map;
  }, [roots]);

  const [selected, setSelected] = useControllable<string | null>(value, defaultValue);
  const [openIds, setOpenIds] = useControllable<string[]>(
    expanded,
    () => (defaultExpanded === "all" ? getFolderIds(nodes) : defaultExpanded),
    onExpandedChange
  );
  const open = React.useMemo(() => new Set(openIds), [openIds]);

  const visible = React.useMemo(() => {
    const out: Item[] = [];
    const walk = (items: Item[]) =>
      items.forEach((it) => {
        out.push(it);
        if (it.folder && open.has(it.id)) walk(it.children);
      });
    walk(roots);
    return out;
  }, [roots, open]);

  const [focusId, setFocusId] = React.useState<string | null>(null);
  const tabId = React.useMemo(() => {
    if (focusId && visible.some((v) => v.id === focusId)) return focusId;
    if (selected && visible.some((v) => v.id === selected)) return selected;
    return visible[0]?.id ?? null;
  }, [focusId, selected, visible]);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const typed = React.useRef({ text: "", timer: 0 });
  React.useEffect(() => {
    const t = typed.current;
    return () => window.clearTimeout(t.timer);
  }, []);

  const toggle = React.useCallback(
    (id: string, next?: boolean) => {
      const isOpen = open.has(id);
      const want = next ?? !isOpen;
      if (want === isOpen) return;
      setOpenIds(want ? [...openIds, id] : openIds.filter((x) => x !== id));
    },
    [open, openIds, setOpenIds]
  );

  const activate = React.useCallback(
    (item: Item) => {
      setFocusId(item.id);
      if (item.folder) toggle(item.id);
      else {
        setSelected(item.id);
        onValueChange?.(item.id, item.node);
      }
    },
    [toggle, setSelected, onValueChange]
  );

  const focusItem = (id: string) => {
    setFocusId(id);
    rootRef.current?.querySelectorAll<HTMLElement>("[data-tree-id]").forEach((el) => {
      if (el.dataset.treeId === id) el.focus();
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target as HTMLElement;
    if (!target.dataset.treeId) return;
    const item = byId.get(target.dataset.treeId);
    if (!item) return;
    const index = visible.findIndex((v) => v.id === item.id);

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (visible[index + 1]) focusItem(visible[index + 1].id);
        return;
      case "ArrowUp":
        e.preventDefault();
        if (visible[index - 1]) focusItem(visible[index - 1].id);
        return;
      case "Home":
        e.preventDefault();
        if (visible[0]) focusItem(visible[0].id);
        return;
      case "End":
        e.preventDefault();
        if (visible.length) focusItem(visible[visible.length - 1].id);
        return;
      case "ArrowRight":
        e.preventDefault();
        if (!item.folder) return;
        if (!open.has(item.id)) toggle(item.id, true);
        else if (item.children[0]) focusItem(item.children[0].id);
        return;
      case "ArrowLeft":
        e.preventDefault();
        if (item.folder && open.has(item.id)) toggle(item.id, false);
        else if (item.parent) focusItem(item.parent);
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        activate(item);
        return;
      case "*": {
        e.preventDefault();
        const siblings = (item.parent ? byId.get(item.parent)!.children : roots).filter((s) => s.folder);
        setOpenIds(Array.from(new Set([...openIds, ...siblings.map((s) => s.id)])));
        return;
      }
    }

    // Type a few letters to jump to a matching name.
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const t = typed.current;
      window.clearTimeout(t.timer);
      t.text += e.key.toLowerCase();
      t.timer = window.setTimeout(() => {
        t.text = "";
      }, 600);
      const ordered = [...visible.slice(index + (t.text.length > 1 ? 0 : 1)), ...visible.slice(0, index + 1)];
      const hit = ordered.find((v) => v.node.name.toLowerCase().startsWith(t.text));
      if (hit) focusItem(hit.id);
    }
  };

  const indent = size === "sm" ? 14 : 16;
  const ctx = React.useMemo<TreeContext>(
    () => ({ open, selected, tabId, guides: showGuides, size, indent, activate }),
    [open, selected, tabId, showGuides, size, indent, activate]
  );

  return (
    <Ctx.Provider value={ctx}>
      <div
        ref={rootRef}
        role="tree"
        aria-label={label}
        data-slot="file-tree"
        className={cn("w-full font-mono text-foreground", className)}
        onKeyDown={handleKeyDown}
        onFocus={(e) => {
          onFocus?.(e);
          const el = e.target as HTMLElement;
          if (el.dataset.treeId) setFocusId(el.dataset.treeId);
        }}
        {...props}
      >
        <Branch items={roots} />
      </div>
    </Ctx.Provider>
  );
}

export { FileTree };
export default FileTree;
