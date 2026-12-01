"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

export default function ToastMessage() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.custom(() => (
          <div className="flex items-start gap-3">
            <span className="relative shrink-0">
              <span className="flex size-10 items-center justify-center rounded-full bg-linear-to-b from-brand-400 to-brand-500 text-sm font-semibold text-white">
                SC
              </span>
              <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-success ring-2 ring-popover" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-title">Sarah Chen</p>
              <p className="text-muted-foreground">Can you review the new pricing page today?</p>
              <p className="mt-1.5 text-xs text-primary">2 min ago</p>
            </div>
          </div>
        ))
      }
    >
      New message
    </Button>
  );
}
