"use client";

import * as React from "react";
import { SignUpForm } from "../signin";

export default function StatesExample() {
  const [loading, setLoading] = React.useState(true);
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-8 p-6 md:grid-cols-2">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Error</p>
        <SignUpForm title="Sign up" description={null} error="This email is already used." showStrength={false} />
      </div>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} className="accent-primary" />
          loading
        </label>
        <SignUpForm title="Sign up" description={null} loading={loading} showStrength={false} />
      </div>
    </div>
  );
}
