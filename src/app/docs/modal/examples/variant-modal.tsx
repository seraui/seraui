"use client";

import { useState } from "react";
import { Modal, type ModalProps } from "../modal";
import { Button } from "@/components/ui/button";

const variants: NonNullable<ModalProps["variant"]>[] = ["default", "centered", "glass"];

export default function VariantModalView() {
  const [variant, setVariant] = useState<ModalProps["variant"] | null>(null);

  return (
    <div className="flex flex-wrap justify-center gap-3 p-4">
      {variants.map((v) => (
        <Button key={v} variant="outline" className="capitalize" onClick={() => setVariant(v)}>
          {v}
        </Button>
      ))}

      <Modal
        open={variant !== null}
        onOpenChange={(o) => !o && setVariant(null)}
        variant={variant ?? "default"}
        size="sm"
        title={`${variant ?? ""} look`.trim()}
        description="Only the look changes. The behavior is the same."
        footer={
          <>
            <Button variant="outline" onClick={() => setVariant(null)}>
              Cancel
            </Button>
            <Button onClick={() => setVariant(null)}>Confirm</Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          default has a header and footer with divider lines, centered stacks and centers everything,
          and glass is a frosted panel.
        </p>
      </Modal>
    </div>
  );
}
