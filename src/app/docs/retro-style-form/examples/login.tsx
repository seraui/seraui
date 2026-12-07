"use client";

import RetroForm, { type FieldConfig } from "../retro-style-form";

const fields: FieldConfig[] = [
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "password", label: "Password", type: "password", required: true, autoComplete: "current-password" },
];

export default function LoginExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <RetroForm
        className="max-w-sm"
        accent="yellow"
        title="Sign in"
        description="Welcome back!"
        submitLabel="Login"
        fields={fields}
        defaultValues={{ email: "" }}
        onSubmit={async (values) => {
          await new Promise((r) => setTimeout(r, 800));
          if (values.password !== "retro123") throw new Error("Wrong password");
        }}
      />
    </div>
  );
}
