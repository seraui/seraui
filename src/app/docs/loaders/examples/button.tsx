"use client";

import * as React from "react";
import { Spinner } from "../loaders";

const base =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md px-5 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-70";

function useFakeRequest(ms = 2000) {
  const [loading, setLoading] = React.useState(false);
  const run = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), ms);
  };
  return { loading, run };
}

export default function LoadersButton() {
  const save = useFakeRequest();
  const send = useFakeRequest();
  const pay = useFakeRequest(2500);

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4 p-6">
      {/* The button tells the screen reader that it is busy, and ignores more presses. */}
      <button type="button" onClick={save.run} disabled={save.loading} aria-busy={save.loading} className={`${base} bg-primary text-primary-foreground hover:bg-primary/90`}>
        {save.loading && <Spinner variant="spin" size="sm" label="" className="text-current" />}
        {save.loading ? "Saving…" : "Save changes"}
      </button>

      <button type="button" onClick={send.run} disabled={send.loading} aria-busy={send.loading} className={`${base} border bg-background hover:bg-muted`}>
        {send.loading ? <Spinner variant="dots" size="sm" label="" className="text-current" /> : null}
        {send.loading ? "Sending" : "Send message"}
      </button>

      <button type="button" onClick={pay.run} disabled={pay.loading} aria-busy={pay.loading} className={`${base} bg-emerald-600 text-white hover:bg-emerald-600/90`}>
        {pay.loading && <Spinner variant="ring" size="sm" label="" className="text-white" />}
        {pay.loading ? "Processing payment…" : "Pay now"}
      </button>
    </div>
  );
}
