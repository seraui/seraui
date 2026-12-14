import React from "react";
import type { PackageManager } from "@/contexts/package-manager-context";
import { cn } from "@/lib/utils";

interface PackageManagerIconProps {
  packageManager: PackageManager;
  size?: number;
  className?: string;
}

const SINGLE_LOGO_SRC: Record<Exclude<PackageManager, "pnpm">, string> = {
  npm: "/logos/install/npm.svg",
  yarn: "/logos/install/yarn.svg",
  bun: "/logos/install/bun.svg",
};

/**
 * Renders the colored brand icon for a package manager from `/logos/install`.
 */
export function PackageManagerIcon({
  packageManager,
  size = 16,
  className,
}: PackageManagerIconProps) {
  const dimensionClass = size === 18 ? "size-[18px]" : "size-4";

  if (packageManager === "pnpm") {
    return (
      <>
        {/* Official pnpm logo from svgl.app, light and dark versions */}
        <img
          src="/logos/install/pnpm-light.svg"
          alt=""
          width={size}
          height={size}
          className={cn("m-0! shrink-0 dark:hidden", dimensionClass, className)}
        />
        <img
          src="/logos/install/pnpm-dark.svg"
          alt=""
          width={size}
          height={size}
          className={cn("m-0! hidden shrink-0 dark:block", dimensionClass, className)}
        />
      </>
    );
  }

  return (
    <img
      src={SINGLE_LOGO_SRC[packageManager]}
      alt=""
      width={size}
      height={size}
      className={cn("m-0! shrink-0", dimensionClass, className)}
    />
  );
}
