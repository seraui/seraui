"use client";

import { useState } from "react";
import { Modal } from "../modal";
import { Button } from "@/components/ui/button";

export default function ConfirmationModalView() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <Button variant="destructive" onClick={() => setOpen(true)} disabled={deleted}>
        {deleted ? "Item deleted" : "Delete item"}
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        size="sm"
        hideClose
        title="Delete this item?"
        description="This action cannot be undone. The item is removed for good."
        footer={
          <>
            <Button variant="outline" data-autofocus onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setDeleted(true);
                setOpen(false);
              }}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
}
