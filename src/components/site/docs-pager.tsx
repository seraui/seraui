"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { navigation } from "@/constants/navigation";

const flattenedNav = navigation.flatMap((section) =>
  section.children.map((item) => ({
    label: item.label.trim(),
    href: item.href,
    section: section.label,
  })),
);

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
}

export function DocsPager() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname || "");
  const currentIndex = flattenedNav.findIndex(
    (item) => normalizePath(item.href) === currentPath,
  );

  if (currentIndex === -1) {
    return null;
  }

  const prev = currentIndex > 0 ? flattenedNav[currentIndex - 1] : null;
  const next =
    currentIndex < flattenedNav.length - 1
      ? flattenedNav[currentIndex + 1]
      : null;

  if (!prev && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-3.5 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/60"
        >
          <ChevronLeft className="size-4 shrink-0 text-zinc-400 dark:text-zinc-500 transition-transform duration-150 ease-out group-hover:-translate-x-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 motion-reduce:transition-none" />
          <div className="min-w-0 flex flex-col">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Previous
            </span>
            <span className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {prev.label}
            </span>
          </div>
        </Link>
      ) : (
        <div className="hidden sm:block" aria-hidden="true" />
      )}

      {next && (
        <Link
          href={next.href}
          className="group flex items-center justify-end gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-3.5 text-right transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/60 sm:col-start-2"
        >
          <div className="min-w-0 flex flex-col">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Next
            </span>
            <span className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {next.label}
            </span>
          </div>
          <ChevronRight className="size-4 shrink-0 text-zinc-400 dark:text-zinc-500 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 motion-reduce:transition-none" />
        </Link>
      )}
    </nav>
  );
}
