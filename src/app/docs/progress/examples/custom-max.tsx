"use client";

import { Progress } from "../progress";

export default function CustomMaxExample() {
  return (
    <div className="mx-auto w-full max-w-md p-6">
      <Progress label="3 of 5 steps" value={3} max={5} variant="success" showValue />
    </div>
  );
}
