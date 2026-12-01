"use client";

import * as React from "react";
import { AnnouncementBanner } from "../announcement";

const GiftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </svg>
);

export default function AnnouncementBanners() {
  const [key, setKey] = React.useState(0);

  return (
    <div className="flex w-full flex-col gap-3">
      <div key={key} className="flex w-full flex-col gap-3">
        <AnnouncementBanner action={{ label: "Read the post", href: "#" }}>
          We&apos;ve updated our privacy policy.
        </AnnouncementBanner>
        <AnnouncementBanner variant="primary" icon={<GiftIcon />} action={{ label: "Claim offer", href: "#" }}>
          Black Friday: 40% off all plans this week.
        </AnnouncementBanner>
        <AnnouncementBanner variant="warning">
          Scheduled maintenance on Sunday, 02:00–04:00 UTC.
        </AnnouncementBanner>
        <AnnouncementBanner variant="success" dismissible={false}>
          All systems operational.
        </AnnouncementBanner>
      </div>
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="mx-auto cursor-pointer text-sm text-primary underline-offset-4 hover:underline"
      >
        Show closed banners again
      </button>
    </div>
  );
}
