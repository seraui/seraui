"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

export default function ToastDescription() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Invitation sent", {
          description: "We emailed sarah@example.com a link to join your team.",
        })
      }
    >
      Show with description
    </Button>
  );
}
