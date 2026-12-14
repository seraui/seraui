"use client";

import { PasswordInput, type PasswordRule } from "../password";

const pinRules: PasswordRule[] = [
  { id: "length", label: "At least 12 characters", test: (v) => v.length >= 12 },
  { id: "words", label: "At least 3 words", test: (v) => v.trim().split(/\s+/).length >= 3 },
  { id: "no-name", label: "Doesn't contain \"sera\"", test: (v) => !!v && !/sera/i.test(v) },
];

export default function PasswordCustomRules() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="passphrase-demo" className="text-sm font-medium text-title">
        Passphrase
      </label>
      <PasswordInput id="passphrase-demo" placeholder="e.g. correct horse battery" showStrength rules={pinRules} />
    </div>
  );
}
