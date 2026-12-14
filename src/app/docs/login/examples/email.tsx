"use client";

import { LoginForm } from "../login";
import { ShieldIcon } from "../login-icons";

export default function EmailExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <LoginForm
        variant="card"
        icon={<ShieldIcon className="size-5" />}
        title="Sign in with email"
        description="Make a new doc to bring your words, data and teams together. For free."
        providers={[]}
        fieldIcons
        showRemember
        submitLabel="Get started"
      />
    </div>
  );
}
