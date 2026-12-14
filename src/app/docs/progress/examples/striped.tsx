"use client";

import { Progress } from "../progress";

export default function StripedExample() {
  return (
    <div className="mx-auto w-full max-w-md p-6">
      <div className="flex w-full flex-col gap-4">
        <Progress value={65} size="lg" striped />
        <Progress value={65} size="lg" striped animateStripes={false} variant="warning" />
      </div>
    </div>
  );
}
