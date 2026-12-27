"use client";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/site/tabs";
import { PackageManagerIcon } from "@/components/site/package-manager-icon";
import { CodeBlock } from "@/components/ui/code-block";
import {
  usePackageManager,
  type PackageManager,
  PM_COMMANDS,
} from "@/contexts/package-manager-context";

const packageManagers = Object.keys(PM_COMMANDS) as PackageManager[];

/** A shadcn command as one tab per package manager. */
export function PackageManagerTabs({ command }: { command: string }) {
  const { packageManager, setPackageManager } = usePackageManager();

  return (
    <Tabs
      value={packageManager}
      onValueChange={(value) => setPackageManager(value as PackageManager)}
    >
      <TabsList>
        {packageManagers.map((pm) => (
          <TabsTrigger key={pm} value={pm} className="flex items-center gap-2">
            <PackageManagerIcon packageManager={pm} />
            {pm}
          </TabsTrigger>
        ))}
      </TabsList>
      {packageManagers.map((pm) => (
        <TabsContent
          key={pm}
          value={pm}
          className="motion-safe:animate-none [&>div]:mt-4 [&_code]:motion-safe:animate-[tabs-fade-in_150ms_ease-out_both]"
        >
          <CodeBlock>
            <code className="language-bash">
              {`${PM_COMMANDS[pm]} shadcn@latest ${command}`}
            </code>
          </CodeBlock>
        </TabsContent>
      ))}
    </Tabs>
  );
}
