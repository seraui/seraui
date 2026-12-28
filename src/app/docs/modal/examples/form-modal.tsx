"use client";

import { useState } from "react";
import { Modal } from "../modal";
import { Button } from "@/components/ui/button";

const field =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function FormModalView() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <Button onClick={() => setOpen(true)}>Edit profile</Button>
      {saved && (
        <p className="text-sm text-muted-foreground" role="status">
          Saved: {saved}
        </p>
      )}

      <Modal
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Edit profile"
        description="Make changes to your profile here."
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setSaved(`${data.get("name")} (${data.get("email")})`);
            setOpen(false);
          }}
        >
          <div className="space-y-1.5">
            <label htmlFor="modal-name" className="text-sm font-medium">Name</label>
            <input id="modal-name" name="name" required defaultValue="Aura" className={field} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="modal-email" className="text-sm font-medium">Email</label>
            <input id="modal-email" name="email" type="email" required defaultValue="aura@example.com" className={field} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
