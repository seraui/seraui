"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { Eye } from "lucide-react";

import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center rounded-full border border-zinc-200 bg-zinc-100 p-1 gap-1 dark:border-zinc-800 dark:bg-zinc-900",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const isPreviewTab =
    typeof children === "string" && children.toLowerCase() === "preview";

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "relative inline-flex h-8 items-center justify-center px-2 sm:px-5 py-1 text-sm font-medium whitespace-nowrap transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2",
        "rounded-full",
        "cursor-pointer",
        // The active tab is clearly lighter than the bar in light mode and clearly lighter in dark mode.
        "data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:ring-1 data-[state=active]:ring-zinc-200 dark:data-[state=active]:bg-zinc-700 dark:data-[state=active]:text-white dark:data-[state=active]:ring-0",
        "data-[state=inactive]:bg-transparent data-[state=inactive]:text-zinc-500 data-[state=inactive]:hover:text-zinc-900 dark:data-[state=inactive]:text-zinc-400 dark:data-[state=inactive]:hover:text-zinc-200",
        className
      )}
      {...props}
    >
      {isPreviewTab && <Eye className="w-4 h-4 mr-2" />}
      {children}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "focus-visible:ring-ring relative mt-2 rounded-lg ring-offset-blue-50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden border border-zinc-200 dark:border-zinc-700",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
