"use client";

import { Progress } from "../progress";

export default function VariantsExample() {
  return (
    <div className="mx-auto w-full max-w-md p-6">
      <div className="flex w-full flex-col gap-4">
        <Progress label="Default" value={40} />
        <Progress label="Gradient" value={60} variant="gradient" />
        <Progress label="Success" value={100} variant="success" />
        <Progress label="Warning" value={75} variant="warning" />
        <Progress label="Error" value={30} variant="error" />
      </div>
    </div>
  );
}
