"use client";

import * as React from "react";
import { SearchInput } from "../search";

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Grape", "Lemon", "Mango", "Orange", "Peach", "Pear", "Plum"];

// Pretend server call.
const searchFruits = (q: string) =>
  new Promise<string[]>((resolve) =>
    setTimeout(() => resolve(fruits.filter((f) => f.toLowerCase().includes(q.toLowerCase()))), 600)
  );

export default function SearchDebounced() {
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<string[] | null>(null);
  const [calls, setCalls] = React.useState(0);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SearchInput
        aria-label="Search fruits"
        placeholder="Search fruits..."
        loading={loading}
        debounce={400}
        onSearch={async (q) => {
          if (!q) return setResults(null);
          setCalls((c) => c + 1);
          setLoading(true);
          setResults(await searchFruits(q));
          setLoading(false);
        }}
      />
      <p className="text-xs text-muted-foreground">Searches run: {calls}</p>
      {results && (
        <p role="status" className="text-sm text-title">
          {results.length ? results.join(", ") : "No fruits found"}
        </p>
      )}
    </div>
  );
}
