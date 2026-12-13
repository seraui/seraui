"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { Eye } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

interface TabsContextValue {
  activeValue?: string;
  pillLayoutId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ value, defaultValue, onValueChange, ...props }, ref) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const pillLayoutId = React.useId();

  const activeValue = value !== undefined ? value : internalValue;

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (value === undefined) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [value, onValueChange]
  );

  const contextValue = React.useMemo(
    () => ({ activeValue, pillLayoutId }),
    [activeValue, pillLayoutId]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <TabsPrimitive.Root
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        {...props}
      />
    </TabsContext.Provider>
  );
});
Tabs.displayName = TabsPrimitive.Root.displayName;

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
  const tabsContext = React.useContext(TabsContext);
  const shouldReduceMotion = useReducedMotion();
  const isPreviewTab =
    typeof children === "string" && children.toLowerCase() === "preview";
  const isActive =
    tabsContext !== null &&
    props.value !== undefined &&
    tabsContext.activeValue === props.value;

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "relative isolate inline-flex h-8 items-center justify-center px-2 sm:px-5 py-1 text-sm font-medium whitespace-nowrap transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2",
        "rounded-full",
        "cursor-pointer",
        "data-[state=active]:text-zinc-900 dark:data-[state=active]:text-white",
        "data-[state=inactive]:bg-transparent data-[state=inactive]:text-zinc-500 data-[state=inactive]:hover:text-zinc-900 dark:data-[state=inactive]:text-zinc-400 dark:data-[state=inactive]:hover:text-zinc-200",
        className
      )}
      {...props}
    >
      {isActive && (
        <motion.span
          layoutId={tabsContext.pillLayoutId}
          aria-hidden="true"
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", duration: 0.28, bounce: 0.15 }
          }
          className="absolute inset-0 -z-10 rounded-full bg-white ring-1 ring-zinc-200 dark:bg-zinc-700 dark:ring-0"
        />
      )}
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
      "focus-visible:ring-ring relative mt-2 rounded-lg ring-offset-blue-50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden motion-safe:animate-[tabs-fade-in_150ms_ease-out_backwards]",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
