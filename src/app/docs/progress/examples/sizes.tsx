"use client";

import { Progress } from "../progress";

export default function SizesExample() {
  return (
    <div className="mx-auto w-full max-w-md p-6">
      <div className="flex w-full flex-col gap-4">
        <Progress value={50} size="sm" />
        <Progress value={50} size="md" />
        <Progress value={50} size="lg" />
      </div>
    </div>
  );
}
