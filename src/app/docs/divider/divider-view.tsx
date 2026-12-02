"use client";

import { Divider } from "./divider";

export default function DividerView() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <p className="text-sm text-muted-foreground">Tickets Sold</p>
      <p className="text-3xl font-semibold text-foreground">1,587</p>

      <Divider className="my-6">Details</Divider>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Ticket sales peaked in March, largely due to the{" "}
        <b className="font-semibold text-foreground">&ldquo;March Mountain Madness&rdquo;</b>{" "}
        event on March 12th, drawing significant tourist interest. Local hotel
        partnerships and targeted social promotions further boosted online
        bookings.
      </p>

      <Divider variant="dashed" align="start" className="my-6">
        Section break
      </Divider>

      <div className="flex justify-center">
        <button
          type="button"
          className="cursor-pointer rounded-full border bg-background px-3 py-1.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          Show more
        </button>
      </div>
    </div>
  );
}
