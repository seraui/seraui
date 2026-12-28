"use client";

import { useState } from "react";
import { Modal } from "../modal";
import { Button } from "@/components/ui/button";

export default function BasicModalView() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center p-4">
      <Button onClick={() => setOpen(true)}>Open modal</Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Basic modal"
        description="Press Esc, click outside, or use the buttons to close."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Got it</Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          This is a basic modal. Put any content here. Focus stays inside
          while it is open and returns to the button when it closes.
        </p>
      </Modal>
    </div>
  );
}
