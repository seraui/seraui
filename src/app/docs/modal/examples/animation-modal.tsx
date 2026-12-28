"use client";

import { useState } from "react";
import { Modal, type ModalProps } from "../modal";
import { Button } from "@/components/ui/button";

const animations: NonNullable<ModalProps["animation"]>[] = [
  "scale",
  "slide",
  "slide-up",
  "fade",
  "bounce",
  "flip",
];

export default function AnimationModalView() {
  const [active, setActive] = useState<ModalProps["animation"] | null>(null);

  return (
    <div className="flex flex-wrap justify-center gap-3 p-4">
      {animations.map((a) => (
        <Button key={a} variant="outline" className="capitalize" onClick={() => setActive(a)}>
          {a}
        </Button>
      ))}

      <Modal
        open={active !== null}
        onOpenChange={(o) => !o && setActive(null)}
        animation={active ?? "scale"}
        size="sm"
        title={`${active ?? ""} animation`.trim()}
        footer={<Button onClick={() => setActive(null)}>Close</Button>}
      >
        <p className="text-sm text-muted-foreground">
          The modal animates in and out with the <b>{active}</b> style. The
          animation is off for people who prefer reduced motion.
        </p>
      </Modal>
    </div>
  );
}
