"use client";

import { LoginForm } from "../login";
import { GithubIcon, GoogleIcon } from "../login-icons";

export default function PlainExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <LoginForm
        variant="plain"
        icon={null}
        title="Welcome back"
        description="Enter your email below to sign in to your account"
        providersPosition="bottom"
        providerLayout="grid"
        providers={[
          { id: "google", label: "Google", icon: <GoogleIcon className="size-4" /> },
          { id: "github", label: "GitHub", icon: <GithubIcon className="size-4" /> },
        ]}
      />
    </div>
  );
}
