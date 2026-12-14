"use client";

import * as React from "react";
import RetroButton from "../retro-button";

export default function LoadingExample() {
  const [saving, setSaving] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const save = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setDone(false);
    setSaving(true);
    timerRef.current = setTimeout(() => {
      setSaving(false);
      setDone(true);
    }, 1500);
  };

  return (
    <div className="flex w-full flex-col items-center gap-4 p-8">
      <div className="flex items-center gap-3">
        <RetroButton loading={saving} onClick={save}>Save changes</RetroButton>
        <RetroButton variant="outline" disabled={saving}>Cancel</RetroButton>
      </div>
      <p role="status" className="h-5 text-sm text-muted-foreground">{done ? "Saved." : ""}</p>
    </div>
  );
}
