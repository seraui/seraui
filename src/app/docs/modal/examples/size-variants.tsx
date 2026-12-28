"use client";

import { useState } from "react";
import { Modal, type ModalProps } from "../modal";
import { Button } from "@/components/ui/button";

const sizes: NonNullable<ModalProps["size"]>[] = ["xs", "sm", "md", "lg", "xl", "full"];

export default function SizeVariantsView() {
  const [size, setSize] = useState<ModalProps["size"] | null>(null);

  return (
    <div className="flex flex-wrap justify-center gap-3 p-4">
      {sizes.map((s) => (
        <Button key={s} variant="outline" onClick={() => setSize(s)}>
          {s.toUpperCase()}
        </Button>
      ))}

      <Modal
        open={size !== null}
        onOpenChange={(o) => !o && setSize(null)}
        size={size ?? "md"}
        title={`Size ${size ?? ""}`.trim()}
        description="The width is capped, and tall content scrolls inside the modal."
        footer={<Button onClick={() => setSize(null)}>Close</Button>}
      >
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            Sizes are xs (20rem), sm (28rem), md (32rem), lg (42rem) and xl (56rem).
            full fills the screen with a small margin. On a phone every size fits
            the screen.
          </p>
          <p>
            Long content scrolls in the body while the header and footer stay
            in place.
          </p>
        </div>
      </Modal>
    </div>
  );
}
