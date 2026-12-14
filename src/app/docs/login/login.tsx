"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  AppleIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  SpinnerIcon,
  UserIcon,
  XIcon,
} from "./login-icons";

export interface LoginProvider {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

export const defaultProviders: LoginProvider[] = [
  { id: "apple", label: "Apple", icon: <AppleIcon className="size-5" /> },
  { id: "google", label: "Google", icon: <GoogleIcon className="size-5" /> },
  { id: "x", label: "X", icon: <XIcon className="size-4" /> },
];

export interface LoginFormProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "title"> {
  /** Called with the values once the email and password pass the checks. */
  onSubmit?: (values: LoginValues) => void | Promise<void>;
  onProviderClick?: (id: string) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Icon in the header. Pass `null` to hide it. */
  icon?: React.ReactNode;
  providers?: LoginProvider[];
  /** `icons`: one row of icon buttons. `grid`: two columns with labels. `stack`: full-width rows. */
  providerLayout?: "icons" | "grid" | "stack";
  /** Show social buttons before the form, or after it. */
  providersPosition?: "top" | "bottom";
  dividerText?: string;
  /** Icons inside the inputs. */
  fieldIcons?: boolean;
  showRemember?: boolean;
  forgotHref?: string;
  signupHref?: string;
  signupText?: React.ReactNode;
  submitLabel?: string;
  /** Show a spinner and disable the form. Without this, an async `onSubmit` sets it for you. */
  loading?: boolean;
  /** Message for a failed sign-in, shown above the button. */
  error?: React.ReactNode;
  variant?: "card" | "gradient" | "plain";
}

const rootVariants = cva("w-full text-card-foreground", {
  variants: {
    variant: {
      card: "max-w-[350px] space-y-6 rounded-xl border bg-card p-6 shadow-lg",
      gradient: "max-w-[350px] overflow-hidden rounded-2xl border bg-card shadow-xl",
      plain: "max-w-[350px] space-y-6",
    },
  },
  defaultVariants: { variant: "card" },
});

const inputClass =
  "peer h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm({
  onSubmit,
  onProviderClick,
  title = "Welcome back",
  description = "Enter your credentials to sign in",
  icon,
  providers = defaultProviders,
  providerLayout = "icons",
  providersPosition = "top",
  dividerText = "Or continue with",
  fieldIcons = false,
  showRemember = false,
  forgotHref = "#",
  signupHref = "#",
  signupText = "Sign up",
  submitLabel = "Sign in",
  loading,
  error,
  variant = "card",
  className,
  ...props
}: LoginFormProps) {
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const [touched, setTouched] = React.useState({ email: false, password: false });
  const [busy, setBusy] = React.useState(false);
  const isLoading = loading ?? busy;
  const mounted = React.useRef(true);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const emailError = !email ? "Enter your email." : !emailPattern.test(email) ? "Enter a valid email address." : "";
  const passwordError = !password ? "Enter your password." : "";
  const showEmailError = touched.email && emailError;
  const showPasswordError = touched.password && passwordError;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (emailError || passwordError || isLoading) return;
    try {
      setBusy(true);
      await onSubmit?.({ email, password, remember });
    } finally {
      if (mounted.current) setBusy(false);
    }
  };

  const headerIcon = icon === undefined ? <UserIcon className="size-5" /> : icon;

  const providerButtons = providers.length > 0 && (
    <div
      className={cn(
        "grid gap-2",
        providerLayout === "icons" && "grid-flow-col auto-cols-fr",
        providerLayout === "grid" && "grid-cols-2",
        providerLayout === "stack" && "grid-cols-1"
      )}
    >
      {providers.map((p) => (
        <button
          key={p.id}
          type="button"
          disabled={isLoading}
          aria-label={providerLayout === "icons" ? `Continue with ${p.label}` : undefined}
          onClick={() => onProviderClick?.(p.id)}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-3 text-sm font-medium shadow-xs outline-none transition-[color,background-color,transform] duration-150 ease-out hover:bg-accent hover:text-accent-foreground motion-safe:active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
        >
          {p.icon}
          {providerLayout === "icons" ? null : providerLayout === "stack" ? `Continue with ${p.label}` : p.label}
        </button>
      ))}
    </div>
  );

  const divider = providers.length > 0 && (
    <div className="relative">
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className={cn("px-2 text-muted-foreground", variant === "plain" ? "bg-background" : "bg-card")}>{dividerText}</span>
      </div>
    </div>
  );

  const fieldIconClass = "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground peer-focus-visible:text-foreground";

  const form = (
    <form noValidate aria-busy={isLoading || undefined} onSubmit={handleSubmit} className="space-y-4" {...props}>
      <div className="space-y-2">
        <label htmlFor={`${id}-email`} className="text-sm font-medium leading-none">Email</label>
        <div className="relative">
          <input
            id={`${id}-email`}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            disabled={isLoading}
            aria-invalid={showEmailError ? true : undefined}
            aria-describedby={showEmailError ? `${id}-email-error` : undefined}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={cn(inputClass, fieldIcons && "pl-9")}
          />
          {fieldIcons && <MailIcon className={fieldIconClass} />}
        </div>
        {showEmailError && (
          <p id={`${id}-email-error`} className="text-xs text-destructive">{emailError}</p>
        )}
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor={`${id}-password`} className="text-sm font-medium leading-none">Password</label>
          {!showRemember && forgotHref && (
            <a href={forgotHref} className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Forgot password?</a>
          )}
        </div>
        <div className="relative">
          <input
            id={`${id}-password`}
            type={show ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            disabled={isLoading}
            aria-invalid={showPasswordError ? true : undefined}
            aria-describedby={showPasswordError ? `${id}-password-error` : undefined}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            className={cn(inputClass, "pr-10", fieldIcons && "pl-9")}
          />
          {fieldIcons && <LockIcon className={fieldIconClass} />}
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
            className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {show ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
          </button>
        </div>
        {showPasswordError && (
          <p id={`${id}-password-error`} className="text-xs text-destructive">{passwordError}</p>
        )}
      </div>
      {showRemember && (
        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={remember}
              disabled={isLoading}
              onChange={(e) => setRemember(e.target.checked)}
              className="size-4 rounded border-input accent-primary"
            />
            Remember me
          </label>
          {forgotHref && (
            <a href={forgotHref} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Forgot password?</a>
          )}
        </div>
      )}
      {error && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      )}
      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-[color,background-color,transform] duration-150 ease-out hover:bg-primary/90 motion-safe:active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-70"
      >
        {isLoading && <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" />}
        {isLoading ? "Signing in..." : submitLabel}
      </button>
    </form>
  );

  const header = (
    <div className={cn("space-y-3 text-center", variant === "gradient" && "text-white")}>
      {headerIcon && (
        <div
          className={cn(
            "mx-auto inline-flex size-10 items-center justify-center rounded-lg border bg-muted text-foreground",
            variant === "gradient" && "border-white/30 bg-white/20 text-white backdrop-blur"
          )}
        >
          {headerIcon}
        </div>
      )}
      <div>
        <div role="heading" aria-level={2} className="text-2xl font-semibold tracking-tight">{title}</div>
        {description && (
          <p className={cn("mt-1 text-sm", variant === "gradient" ? "text-white/80" : "text-muted-foreground")}>{description}</p>
        )}
      </div>
    </div>
  );

  const footer = signupHref && (
    <p className="text-center text-sm text-muted-foreground">
      Don&apos;t have an account?{" "}
      <a href={signupHref} className="font-medium text-foreground underline underline-offset-4 hover:text-primary">{signupText}</a>
    </p>
  );

  const body = (
    <>
      {providersPosition === "top" && providerButtons}
      {providersPosition === "top" && divider}
      {form}
      {providersPosition === "bottom" && divider}
      {providersPosition === "bottom" && providerButtons}
      {footer}
    </>
  );

  return (
    <div data-slot="login-form" className={cn(rootVariants({ variant }), className)}>
      {variant === "gradient" ? (
        <>
          <div className="bg-primary text-primary-foreground px-6 py-8">{header}</div>
          <div className="space-y-6 p-6">{body}</div>
        </>
      ) : (
        <>
          {header}
          {body}
        </>
      )}
    </div>
  );
}

export default LoginForm;
