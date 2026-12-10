"use client";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/site/tabs";
import { usePackageManager, type PackageManager } from "@/contexts/package-manager-context";
import { FaYarn } from "react-icons/fa";
import { SiNpm, SiBun } from "react-icons/si";

interface PackageManagerTabsProps {
  children: React.ReactNode;
  className?: string;
}

interface TabContentProps {
  packageManager: PackageManager;
  children: React.ReactNode;
}

// Individual tab content component
export function PMTabContent({ packageManager, children }: TabContentProps) {
  return (
    <TabsContent value={packageManager}>
      {children}
    </TabsContent>
  );
}

// Main package manager tabs component
export function PackageManagerTabs({ children, className }: PackageManagerTabsProps) {
  const { packageManager, setPackageManager } = usePackageManager();

  const packageManagers: PackageManager[] = ["npm", "pnpm", "yarn", "bun"];

  const getIcon = (pm: PackageManager) => {
    switch (pm) {
      case "npm":
        return <SiNpm className="w-4 h-4" />;
      case "pnpm":
        return (
          <>
            {/* Official pnpm logo from svgl.app, light and dark versions */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/install/pnpm-light.svg" alt="" width={16} height={16} className="m-0! size-4 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/install/pnpm-dark.svg" alt="" width={16} height={16} className="m-0! hidden size-4 dark:block" />
          </>
        );
      case "yarn":
        return <FaYarn className="w-4 h-4" />;
      case "bun":
        return <SiBun className="w-4 h-4" />;
    }
  };

  return (
    <Tabs 
      value={packageManager} 
      onValueChange={(value) => setPackageManager(value as PackageManager)}
      className={className}
    >
      <TabsList>
        {packageManagers.map((pm) => (
          <TabsTrigger key={pm} value={pm} className="flex items-center gap-2">
            {getIcon(pm)}
            {pm}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}

// Convenience components for each package manager
export function NPMTabContent({ children }: { children: React.ReactNode }) {
  return <PMTabContent packageManager="npm">{children}</PMTabContent>;
}

export function PNPMTabContent({ children }: { children: React.ReactNode }) {
  return <PMTabContent packageManager="pnpm">{children}</PMTabContent>;
}

export function YarnTabContent({ children }: { children: React.ReactNode }) {
  return <PMTabContent packageManager="yarn">{children}</PMTabContent>;
}

export function BunTabContent({ children }: { children: React.ReactNode }) {
  return <PMTabContent packageManager="bun">{children}</PMTabContent>;
}

// Export alias for PackageManagerTabs
export { PackageManagerTabs as PMTabs };
