"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

export default function ToastAction() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast("Message archived", {
            action: { label: "Undo", onClick: () => toast.success("Message restored") },
          })
        }
      >
        Archive message
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.info("Update available", {
            description: "Version 2.1 is ready to install.",
            duration: Infinity,
            action: { label: "Update now", onClick: () => toast.success("Updating...") },
            cancel: { label: "Later" },
          })
        }
      >
        With cancel
      </Button>
    </div>
  );
}
