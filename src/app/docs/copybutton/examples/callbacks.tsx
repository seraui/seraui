"use client";

import * as React from "react";
import { CopyButton } from "../copybutton";

export default function CallbacksExample() {
  const [log, setLog] = React.useState("Nothing copied yet.");
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-3">
      <CopyButton
        variant="outline"
        label="Copy the time"
        text={() => new Date().toLocaleTimeString()}
        onCopy={(text) => setLog(`Copied ${text}`)}
        onError={() => setLog("Your browser blocked the copy.")}
      />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {log}
      </p>
    </div>
  );
}
