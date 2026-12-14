"use client";

import * as React from "react";

import { PatternLock } from "./pattern-lock";

export default function PatternLockExample() {
  const [saved, setSaved] = React.useState<number[] | null>(null);
  const [unlocked, setUnlocked] = React.useState(false);
  const timers = React.useRef<number[]>([]);

  React.useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  return (
    <div className="flex flex-col items-center gap-3 p-6">
      {!saved && (
        <>
          <p className="text-base font-semibold">Step 1: set a pattern</p>
          <PatternLock mode="set" onSetPattern={(p) => later(() => setSaved(p), 700)} />
        </>
      )}
      {saved && !unlocked && (
        <>
          <p className="text-base font-semibold">Step 2: unlock</p>
          <PatternLock mode="unlock" pattern={saved} onUnlock={(ok) => ok && later(() => setUnlocked(true), 600)} />
        </>
      )}
      {unlocked && (
        <div className="flex flex-col items-center gap-3 py-10">
          <p className="text-lg font-semibold">Unlocked</p>
          <button
            type="button"
            onClick={() => {
              setSaved(null);
              setUnlocked(false);
            }}
            className="bg-primary text-primary-foreground cursor-pointer rounded-md px-4 py-2 text-sm font-medium"
          >
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
