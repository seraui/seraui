"use client";

import * as React from "react";
import { Announcement } from "../announcement";

export default function AnnouncementStates() {
  const [clicks, setClicks] = React.useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Announcement href="#">Link (href)</Announcement>
        <Announcement onClick={() => setClicks((c) => c + 1)}>Button (onClick)</Announcement>
        <Announcement>Static text</Announcement>
        <Announcement href="#" disabled>
          Disabled
        </Announcement>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        Button clicked {clicks} {clicks === 1 ? "time" : "times"}
      </p>
    </div>
  );
}
