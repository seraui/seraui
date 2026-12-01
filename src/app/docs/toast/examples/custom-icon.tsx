"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function ToastCustomIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast("You have 3 new emails", { icon: <MailIcon />, description: "From your team inbox" })
        }
      >
        Custom icon
      </Button>
      <Button variant="outline" onClick={() => toast.success("Saved", { icon: null })}>
        No icon
      </Button>
    </div>
  );
}
