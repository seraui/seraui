"use client";

import { Progress } from "../progress";

export default function IndeterminateExample() {
  return (
    <div className="mx-auto w-full max-w-md p-6">
      <Progress label="Loading" value={null} />
    </div>
  );
}
