"use client";

import { Button } from "@/components/ui/button";
import { toast, Toaster } from "./toast";

export default function ToastView() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {/* Render the Toaster once in your app, e.g. in the root layout. */}
      <Toaster />
      <Button
        variant="outline"
        onClick={() =>
          toast("Event has been created", {
            description: "Sunday, December 03, 2026 at 9:00 AM",
            action: { label: "Undo", onClick: () => toast("Event removed") },
          })
        }
      >
        Show toast
      </Button>
      <Button variant="outline" onClick={() => toast.success("Profile updated")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Could not save changes")}>
        Error
      </Button>
    </div>
  );
}
