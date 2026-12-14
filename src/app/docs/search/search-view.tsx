"use client";

import * as React from "react";
import { SearchInput } from "./search";

type Item = { id: number; name: string; meta: string; dot: string; logo: React.ReactNode };

const Logo = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <span aria-hidden className={`flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white ${className}`}>
    {children}
  </span>
);

const initialItems: Item[] = [
  { id: 1, name: "Slack", meta: "4 messages", dot: "bg-info", logo: <Logo className="bg-[#4A154B]">S</Logo> },
  { id: 2, name: "Binance", meta: "8 updates", dot: "bg-warning", logo: <Logo className="bg-[#F0B90B]">B</Logo> },
  { id: 3, name: "Dribbble", meta: "2 updates", dot: "bg-destructive", logo: <Logo className="bg-[#EA4C89]">D</Logo> },
  { id: 4, name: "Figma", meta: "12 comments", dot: "bg-success", logo: <Logo className="bg-[#1E1E1E]">F</Logo> },
];

// Bold the part of the name that matches the query.
function Highlight({ text, query }: { text: string; query: string }) {
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-transparent font-semibold text-primary">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

export default function SearchView() {
  const [query, setQuery] = React.useState("");
  const [items, setItems] = React.useState(initialItems);
  const [active, setActive] = React.useState(0);
  const [picked, setPicked] = React.useState<string | null>(null);
  const listId = React.useId();

  const results = items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

  React.useEffect(() => setActive(0), [query]);

  const choose = (item: Item) => setPicked(item.name);

  return (
    <div className="w-full max-w-md rounded-xl border bg-popover p-3 shadow-sm">
      <SearchInput
        size="lg"
        shortcut="j"
        placeholder="Search apps..."
        value={query}
        onValueChange={setQuery}
        role="combobox"
        aria-label="Search apps"
        aria-expanded={results.length > 0}
        aria-controls={listId}
        aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (results.length === 0) return;
            setActive((i) => Math.min(i + 1, results.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (results.length === 0) return;
            setActive((i) => Math.max(i - 1, 0));
          } else if (event.key === "Enter" && results[active]) {
            choose(results[active]);
          }
        }}
      />

      <div className="mt-4 flex items-center justify-between px-1">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {query ? "Results" : "Recent searches"}
        </p>
        {items.length > 0 && !query && (
          <button
            type="button"
            onClick={() => setItems([])}
            className="cursor-pointer rounded-md px-2 py-1 text-xs text-muted-foreground outline-none transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-colors motion-reduce:active:scale-100 [@media(hover:hover)]:hover:bg-accent [@media(hover:hover)]:hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            Clear all
          </button>
        )}
      </div>

      <ul id={listId} role="listbox" aria-label="Search results" className="mt-2 flex flex-col gap-1">
        {results.map((item, index) => (
          <li
            key={item.id}
            id={`${listId}-${item.id}`}
            role="option"
            aria-selected={index === active}
            onMouseMove={() => setActive(index)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(item)}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-title aria-selected:bg-accent"
          >
            {item.logo}
            <span className="flex-1">
              <Highlight text={item.name} query={query} />
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span aria-hidden className={`size-1.5 rounded-full ${item.dot}`} />
              {item.meta}
            </span>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          {query ? <>No results for &ldquo;{query}&rdquo;</> : "No recent searches"}
        </p>
      )}

      <p role="status" className="mt-2 px-1 text-xs text-muted-foreground">
        {picked ? `Opened ${picked}` : "Use ↑ ↓ and Enter to choose"}
      </p>
    </div>
  );
}
