"use client";

import { Button } from "@/components/ui/button";
import { toast, type ToastPosition } from "../toast";

const positions: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

export default function ToastPositions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {positions.map((position) => (
        <Button
          key={position}
          variant="outline"
          size="sm"
          onClick={() => toast(`Shown at ${position}`, { position })}
        >
          {position}
        </Button>
      ))}
    </div>
  );
}
