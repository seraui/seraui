"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

export default function ToastTypes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" onClick={() => toast("Changes saved as draft")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Payment received")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("A new version is available")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Storage is 90% full")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.error("Connection lost")}>
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          const id = toast.loading("Uploading files...");
          setTimeout(() => toast.dismiss(id), 2500);
        }}
      >
        Loading
      </Button>
    </div>
  );
}
