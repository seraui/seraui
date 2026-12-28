"use client";

import { useState } from "react";
import { Modal, type ModalProps } from "../modal";
import { Button } from "@/components/ui/button";

type Tone = NonNullable<ModalProps["tone"]>;

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// Button colors for each tone (theme colors).
const toneButton: Record<Exclude<Tone, "neutral">, string> = {
  success: "border-transparent from-[var(--success)] to-[var(--success)] text-white",
  info: "border-transparent from-[var(--info)] to-[var(--info)] text-white",
  warning: "border-transparent from-[var(--warning)] to-[var(--warning)] text-white",
  danger: "border-transparent from-[var(--destructive)] to-[var(--destructive)] text-white",
};

const items: Record<Exclude<Tone, "neutral">, { label: string; title: string; text: string; action: string; icon: React.ReactNode }> = {
  success: {
    label: "Success",
    title: "Payment received",
    text: "Your order is confirmed. A receipt is on its way to your email.",
    action: "Continue",
    icon: <Icon><path d="M20 6 9 17l-5-5" /></Icon>,
  },
  info: {
    label: "Info",
    title: "Scheduled maintenance",
    text: "The dashboard will be read-only on Sunday from 02:00 to 03:00 UTC.",
    action: "Got it",
    icon: <Icon><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></Icon>,
  },
  warning: {
    label: "Warning",
    title: "Your trial ends tomorrow",
    text: "Choose a plan now to keep your projects and team members.",
    action: "Choose a plan",
    icon: <Icon><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></Icon>,
  },
  danger: {
    label: "Danger",
    title: "Delete this project?",
    text: "All files and comments are removed for good. This cannot be undone.",
    action: "Delete project",
    icon: <Icon><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Icon>,
  },
};

export default function IconModalView() {
  const [tone, setTone] = useState<keyof typeof items | null>(null);
  const item = tone ? items[tone] : null;

  return (
    <div className="flex flex-wrap justify-center gap-3 p-4">
      {(Object.keys(items) as (keyof typeof items)[]).map((t) => (
        <Button key={t} className={toneButton[t]} onClick={() => setTone(t)}>
          {items[t].label}
        </Button>
      ))}

      <Modal
        open={tone !== null}
        onOpenChange={(o) => !o && setTone(null)}
        variant="centered"
        size="sm"
        icon={item?.icon}
        tone={tone ?? "neutral"}
        title={item?.title}
        description={item?.text}
        footer={
          <>
            <Button variant="outline" onClick={() => setTone(null)}>
              Cancel
            </Button>
            <Button data-autofocus className={tone ? toneButton[tone] : undefined} onClick={() => setTone(null)}>
              {item?.action}
            </Button>
          </>
        }
      />
    </div>
  );
}
