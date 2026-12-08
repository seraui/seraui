import type { ReactNode } from "react";

// A photo with fine detail behind the glass, so the bending is easy to see.
export function GlassBackdrop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-900 ${className}`}>
      <img
        src="https://images.unsplash.com/photo-1744125156184-e0d7e0bc04c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="relative z-10 flex size-full items-center justify-center p-6">{children}</div>
    </div>
  );
}
