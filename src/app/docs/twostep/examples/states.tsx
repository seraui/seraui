"use client";

import { OtpInput } from "../twostep";

export default function StatesExample() {
  return (
    <div className="mx-auto w-full max-w-md space-y-8 p-6">
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">Invalid</p>
        <OtpInput length={6} defaultValue="123456" invalid />
        <p role="alert" className="text-sm text-destructive">That code is not correct.</p>
      </div>
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">Disabled</p>
        <OtpInput length={6} defaultValue="1234" disabled />
      </div>
    </div>
  );
}
