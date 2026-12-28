"use client";

import { useState } from "react";
import { Modal } from "../modal";
import { Button } from "@/components/ui/button";

export default function SuccessModalView() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center p-4">
      <Button
        variant="secondary"
        className="bg-success text-success-foreground shadow-xs hover:bg-success/90"
        onClick={() => setOpen(true)}
      >
        Complete order
      </Button>

      <Modal open={open} onOpenChange={setOpen} size="sm" hideClose label="Order placed">
        <div className="flex flex-col items-center py-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-success/10 text-success">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12 5 5L20 7" />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold">Order placed</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A receipt is on its way to your email. This modal has no header, so
            it uses its own heading.
          </p>
          <Button className="mt-6 w-full" data-autofocus onClick={() => setOpen(false)}>
            Continue
          </Button>
        </div>
      </Modal>
    </div>
  );
}
