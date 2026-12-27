"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/assets/icons/logo";
import { MobileMenuBody } from "./mobile-menu-body";

/** The phone menu: a modal drawer with the main links and the docs navigation. */
export const MobileMenu = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const shouldReduceMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Follows `open`, not the mount: reopening during the exit animation keeps the same drawer.
  useEffect(() => {
    if (open) drawerRef.current?.focus({ preventScroll: true });
  }, [open]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }
    if (e.key !== "Tab") return;

    // Keep Tab inside the open menu.
    const menu = e.currentTarget;
    const items = menu.querySelectorAll<HTMLElement>("a[href], button");
    const first = items[0];
    const last = items[items.length - 1];
    const focused = document.activeElement;
    if (e.shiftKey && (focused === first || focused === menu)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && focused === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="mobile-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[9999] bg-black/50 md:hidden"
            onClick={onClose}
          />
          <motion.div
            key="mobile-sidebar-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { transform: "translateX(-100%)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { transform: "translateX(0%)" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.15 } }
                : {
                    transform: "translateX(-100%)",
                    transition: { duration: 0.24, ease: [0.32, 0.72, 0, 1] },
                  }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                : { duration: 0.32, ease: [0.32, 0.72, 0, 1] }
            }
            className="fixed top-0 left-0 z-[10000] h-full w-4/5 bg-zinc-50 dark:bg-zinc-950 border-r border-zinc-200/80 dark:border-zinc-800/80 shadow-xl outline-none md:hidden"
          >
            <div className="w-full px-6 py-4 flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80">
              <Link
                href="/"
                onClick={onClose}
                className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600 active:scale-[0.98] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <Logo className="size-6 fill-rose-500" />
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-1.5 -mr-1.5 rounded-md text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/70 active:scale-[0.97] transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <MobileMenuBody onClose={onClose} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
