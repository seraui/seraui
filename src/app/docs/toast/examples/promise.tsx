"use client";

import { Button } from "@/components/ui/button";
import { toast } from "../toast";

const save = (ok: boolean) =>
  new Promise<{ name: string }>((resolve, reject) =>
    setTimeout(() => (ok ? resolve({ name: "report.pdf" }) : reject(new Error("Network error"))), 1500)
  );

export default function ToastPromise() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(save(true), {
            loading: "Uploading...",
            success: (file) => `${file.name} uploaded`,
            error: "Upload failed",
          })
        }
      >
        Upload (succeeds)
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast
            .promise(save(false), {
              loading: "Uploading...",
              success: "Uploaded",
              error: (err) => `Upload failed: ${(err as Error).message}`,
            })
            .catch(() => {})
        }
      >
        Upload (fails)
      </Button>
    </div>
  );
}
