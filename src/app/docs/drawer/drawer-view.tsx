"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

const sides = ["top", "right", "bottom", "left"] as const;

const inputClass =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-title shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30";

export default function DrawerView() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sides.map((side) => (
        <Drawer key={side} direction={side}>
          <DrawerTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Edit profile</DrawerTitle>
                <DrawerDescription>
                  Make changes to your profile here. Click save when you&apos;re
                  done.
                </DrawerDescription>
              </DrawerHeader>
              <form className="grid gap-4 px-4">
                <div className="grid gap-2">
                  <label htmlFor={`name-${side}`} className="text-sm font-medium text-title">
                    Name
                  </label>
                  <input id={`name-${side}`} defaultValue="John Doe" className={inputClass} />
                </div>
                <div className="grid gap-2">
                  <label htmlFor={`username-${side}`} className="text-sm font-medium text-title">
                    Username
                  </label>
                  <input id={`username-${side}`} defaultValue="@johndoe" className={inputClass} />
                </div>
              </form>
              <DrawerFooter>
                <Button>Save changes</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
