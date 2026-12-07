"use client";

import * as React from "react";
import RetroButton from "../retro-button";

export default function LoadingExample() {
  const [saving, setSaving] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const save = () => {
    setDone(false);
    setSaving(true);
    setTimeout(() => {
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
