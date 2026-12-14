"use client";

import * as React from "react";
import { OtpInput } from "../twostep";

export default function InputsExample() {
  const [code, setCode] = React.useState("");
  return (
    <div className="mx-auto w-full max-w-md space-y-8 p-6">
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">Six digits in two groups</p>
        <OtpInput length={6} groupSize={3} value={code} onChange={setCode} aria-label="One-time code" />
        <p className="text-xs text-muted-foreground">Value: {code || "empty"}</p>
      </div>
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">Masked PIN</p>
        <OtpInput length={4} mask aria-label="PIN" />
      </div>
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">Backup code: letters and digits</p>
        <OtpInput length={8} groupSize={4} type="alphanumeric" size="sm" aria-label="Backup code" />
      </div>
    </div>
  );
}
