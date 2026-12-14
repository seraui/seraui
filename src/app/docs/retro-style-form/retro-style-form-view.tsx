"use client";

import RetroForm, { type FieldConfig } from "./retro-style-form";

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const fields: FieldConfig[] = [
  { name: "username", label: "Username", required: true, minLength: 3, autoComplete: "username", icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /> },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", placeholder: "you@example.com", icon: <Icon d="M4 4h16v16H4zM4 7l8 6 8-6" /> },
  { name: "password", label: "Password", type: "password", required: true, minLength: 8, autoComplete: "new-password", hint: "At least 8 characters.", icon: <Icon d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4" /> },
  { name: "confirm", label: "Confirm password", type: "password", required: true, matches: "password", autoComplete: "new-password", icon: <Icon d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4" /> },
];

export default function RetroFormView() {
  return (
    <div className="flex w-full justify-center p-6">
      <RetroForm
        className="max-w-md"
        title="Register"
        description="Join the retro club!"
        submitLabel="Create account"
        successMessage="Account created."
        fields={fields}
        onSubmit={() => new Promise((r) => setTimeout(r, 900))}
      />
    </div>
  );
}
