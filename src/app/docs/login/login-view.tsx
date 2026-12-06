"use client";

import * as React from "react";
import { LoginForm, type LoginValues } from "./login";

export default function LoginView() {
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (values: LoginValues) => {
    setError(null);
    await new Promise((r) => setTimeout(r, 1200));
    if (values.password !== "password") setError("Wrong email or password. Try the password “password”.");
  };

  return (
    <div className="flex w-full justify-center p-4">
      <LoginForm onSubmit={handleSubmit} error={error} />
    </div>
  );
}
