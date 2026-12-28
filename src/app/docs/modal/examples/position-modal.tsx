"use client";

import { useState } from "react";
import { Modal, type ModalProps } from "../modal";
import { Button } from "@/components/ui/button";

const positions: NonNullable<ModalProps["position"]>[] = ["top", "center", "bottom"];

export default function PositionModalView() {
  const [position, setPosition] = useState<ModalProps["position"] | null>(null);

  return (
    <div className="flex flex-wrap justify-center gap-3 p-4">
      {positions.map((p) => (
        <Button key={p} variant="outline" className="capitalize" onClick={() => setPosition(p)}>
          {p}
        </Button>
      ))}

      <Modal
        open={position !== null}
        onOpenChange={(o) => !o && setPosition(null)}
        position={position ?? "center"}
        animation={position === "bottom" ? "slide-up" : "scale"}
        size="sm"
        title={`Position: ${position ?? ""}`}
        description="The panel sits in the middle, near the top, or at the bottom."
        footer={<Button onClick={() => setPosition(null)}>Close</Button>}
      >
        <p className="text-sm text-muted-foreground">
          The bottom position works like a sheet on phones: it fills the width and has square bottom corners.
        </p>
      </Modal>
    </div>
  );
}
