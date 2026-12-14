"use client";

import * as React from "react";
import { Kbd } from "../kbd";

const keys = ["W", "A", "S", "D"];

export default function LiveExample() {
  const [down, setDown] = React.useState<string[]>([]);

  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      setDown((d) => (d.includes(k) ? d : [...d, k]));
    };
    const off = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      setDown((d) => d.filter((x) => x !== k));
    };
    const clear = () => setDown([]);
    window.addEventListener("keydown", on);
    window.addEventListener("keyup", off);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", on);
      window.removeEventListener("keyup", off);
      window.removeEventListener("blur", clear);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="flex gap-2">
        {keys.map((k) => (
          <Kbd key={k} size="lg" pressed={down.includes(k)} className="size-12 text-lg">
            {k}
          </Kbd>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">Press W, A, S or D on your keyboard.</p>
    </div>
  );
}
