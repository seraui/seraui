"use client";

import { LoginForm } from "../login";
import { DiscordIcon, GithubIcon, ShieldIcon } from "../login-icons";

export default function GradientExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <LoginForm
        variant="gradient"
        icon={<ShieldIcon className="size-5" />}
        title="Welcome back"
        description="Sign in to continue to your account"
        fieldIcons
        showRemember
        providersPosition="bottom"
        providerLayout="grid"
        dividerText="Or continue with"
        providers={[
          { id: "github", label: "GitHub", icon: <GithubIcon className="size-4" /> },
          { id: "discord", label: "Discord", icon: <DiscordIcon className="size-4" /> },
        ]}
        signupText="Sign up for free"
      />
    </div>
  );
}
