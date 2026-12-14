"use client";

import * as React from "react";
import { PasswordInput, getPasswordStrength } from "../password";

export default function PasswordConfirm() {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const mismatch = confirm.length > 0 && confirm !== password;
  const strong = getPasswordStrength(password).score >= 3;
  const canSubmit = strong && confirm === password;

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (canSubmit) setSubmitted(true);
      }}
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="cp-new" className="text-sm font-medium text-title">New password</label>
        <PasswordInput id="cp-new" value={password} onChange={(e) => { setPassword(e.target.value); setSubmitted(false); }} showStrength />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="cp-confirm" className="text-sm font-medium text-title">Confirm password</label>
        <PasswordInput
          id="cp-confirm"
          value={confirm}
          onChange={(e) => { setConfirm(e.target.value); setSubmitted(false); }}
          aria-invalid={mismatch}
          aria-describedby="cp-confirm-help"
          autoComplete="new-password"
        />
        <p id="cp-confirm-help" className={mismatch ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
          {mismatch ? "Passwords don't match." : "Type the same password again."}
        </p>
      </div>
      <button
        type="submit"
        disabled={!canSubmit}
        className="h-10 cursor-pointer rounded-lg bg-linear-to-b from-brand-400 to-brand-500 text-sm font-medium text-white outline-none hover:brightness-105 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:from-muted disabled:to-muted disabled:text-muted-foreground"
      >
        Update password
      </button>
      {submitted && <p role="status" className="text-sm text-success">Password updated.</p>}
    </form>
  );
}
