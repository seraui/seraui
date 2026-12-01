"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

export default function ToastDuration() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" onClick={() => toast("Closes in 1 second", { duration: 1000 })}>
        1 second
      </Button>
      <Button variant="outline" onClick={() => toast("Closes in 10 seconds", { duration: 10000 })}>
        10 seconds
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning("Stays until you close it", { duration: Infinity })
        }
      >
        Persistent
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss()}>
        Dismiss all
      </Button>
    </div>
  );
}
