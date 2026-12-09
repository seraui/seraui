"use client";

import { LoginForm } from "../login";
import { GoogleIcon, ShieldIcon, XIcon } from "../login-icons";

export default function SplitExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border bg-background lg:grid-cols-2">
      <div className="relative hidden flex-col items-center justify-center gap-4 overflow-hidden bg-primary p-10 text-center text-white lg:flex">
        <div className="relative flex size-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
          <ShieldIcon className="size-8" />
        </div>
        <p className="relative text-3xl font-bold">Secure access</p>
        <p className="relative max-w-xs text-white/85">Your trusted platform for secure sign-in and a smooth experience.</p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-10">
        <LoginForm
          variant="plain"
          icon={null}
          title="Sign in"
          description="Access your secure account"
          providerLayout="stack"
          dividerText="Or sign in with email"
          providers={[
            { id: "google", label: "Google", icon: <GoogleIcon className="size-4" /> },
            { id: "x", label: "X", icon: <XIcon className="size-4" /> },
          ]}
        />
      </div>
    </div>
  );
}
