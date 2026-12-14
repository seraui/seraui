"use client";
import { cn } from "@/lib/utils";
import { RotateCw, Expand, Minimize, ExternalLink } from "lucide-react";
import { cloneElement, useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";

type ComponentPreviewProps = {
  component: React.ReactElement;
  reTrigger?: boolean;
  className?: string;
  componentName?: string;
};

export function ComponentRenderer({
  component,
  className,
  reTrigger = false,
  componentName,
}: ComponentPreviewProps) {
  const [key, setKey] = useState(Date.now());
  const [isFullPage, setIsFullPage] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const changeKey = () => {
    setKey(Date.now());
  };

  const handleFullPage = () => {
    setIsFullPage(!isFullPage);
  };

  // In full page mode: lock the page behind, and let Escape close it.
  useEffect(() => {
    if (!isFullPage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullPage(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previous;
    };
  }, [isFullPage]);

  // The buttons stay in the corner of the screen in full page mode, so they do not scroll away with the content.
  const corner = isFullPage ? "fixed z-[10001] bg-white/80 shadow-sm backdrop-blur dark:bg-black/60" : "absolute z-20";

  const handleNewPage = () => {
    if (componentName) {
      // Create a URL for the standalone component view
      const standaloneUrl = `/standalone/${componentName}`;
      window.open(standaloneUrl, '_blank');
    }
  };



  const content = (
    <div
      ref={containerRef}
      className={cn(
        "flex w-full items-center justify-center rounded-lg p-4 relative not-prose grid-bg bg-white dark:bg-black",
        isFullPage ? "fixed inset-0 z-[10000] min-h-screen items-start rounded-none overflow-auto" : "min-h-[350px] border border-border",
        className
      )}
    >
      {componentName && (
        <button
          onClick={handleNewPage}
          className={cn(corner, "top-3 right-12 p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors")}
          aria-label="Open in new page"
          type="button"
        >
          <ExternalLink size={20} className="text-zinc-700 dark:text-zinc-300" />
        </button>
      )}
      <button
        onClick={handleFullPage}
        className={cn(corner, "top-3 right-4 p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors")}
        aria-label={isFullPage ? "Exit full page" : "Toggle full page"}
        aria-pressed={isFullPage}
        type="button"
      >
        {isFullPage ? <Minimize size={20} className="text-zinc-700 dark:text-zinc-300" /> : <Expand size={20} className="text-zinc-700 dark:text-zinc-300" />}
      </button>
      {reTrigger && (
        <div className={`absolute top-3 ${componentName ? 'right-20' : 'right-12'} group`}>
          <button
            onClick={changeKey}
            className="cursor-pointer p-1 flex items-center gap-3 opacity-0 transition-opacity group-hover:opacity-100 text-zinc-700 dark:text-zinc-300"
          >
            <RotateCw size={16} />
          </button>
        </div>
      )}
      <div className={cn(
        "flex items-center justify-center w-full",
        // Full page: `my-auto` centers short content, but never pushes tall content above the top edge (unlike `items-center`).
        isFullPage ? "my-auto" : "h-full"
      )}>
        {reTrigger ? cloneElement(component, { key }) : component}
      </div>
    </div>
  );

  if (isFullPage && typeof document !== "undefined") {
    return (
      <>
        <div className={cn("min-h-[350px] w-full rounded-lg border border-border", className)} aria-hidden="true" />
        {createPortal(content, document.body)}
      </>
    );
  }

  return content;
}
