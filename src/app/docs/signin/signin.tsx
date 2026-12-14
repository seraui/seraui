"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  SpinnerIcon,
} from "./signin-icons";

export interface SignUpValues {
  name: string;
  email: string;
  password: string;
}

export interface SignUpFormProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "title"> {
  /** Called with the name, email and password once all three pass the checks. */
  onSubmit?: (values: SignUpValues) => void | Promise<void>;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** `single` shows the three fields together. `steps` asks for one field at a time with a progress bar. */
  flow?: "single" | "steps";
  variant?: "default" | "brutalist" | "minimal";
  submitLabel?: string;
  /** Shortest password allowed. */
  minPasswordLength?: number;
  /** Bar under the password that rates its strength. */
  showStrength?: boolean;
  /** Small print under the button, such as a link to your terms. */
  terms?: React.ReactNode;
  /** Link of "Sign in". Empty hides the line. */
  signinHref?: string;
  /** Show a spinner and disable the form. Without this, an async `onSubmit` sets it for you. */
  loading?: boolean;
  /** Message for a failed sign-up, such as "This email is already used". */
  error?: React.ReactNode;
}

const rootVariants = cva("w-full max-w-[380px] text-foreground", {
  variants: {
    variant: {
      default: "rounded-2xl border bg-card p-6 shadow-lg sm:p-8",
      brutalist: "border-2 border-foreground bg-card p-6 shadow-[6px_6px_0_0_var(--foreground)] sm:p-8",
      minimal: "p-2",
    },
  },
  defaultVariants: { variant: "default" },
});

const inputVariants = cva(
  "peer block h-12 w-full bg-background px-3 pt-4 text-sm outline-none transition-[color,box-shadow,border-color] disabled:opacity-60 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-input shadow-xs focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:ring-destructive/20",
        brutalist: "border-2 border-foreground font-medium focus-visible:shadow-[3px_3px_0_0_var(--foreground)]",
        minimal: "rounded-none border-0 border-b border-input bg-transparent px-0 focus-visible:border-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 text-sm font-medium outline-none transition-[background-color,box-shadow,translate,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-colors motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        default: "rounded-lg bg-primary text-primary-foreground shadow-xs [@media(hover:hover)]:hover:bg-primary/90 active:scale-[0.97]",
        brutalist:
          "border-2 border-foreground bg-foreground font-bold uppercase tracking-wide text-background shadow-[3px_3px_0_0_var(--muted-foreground)] [@media(hover:hover)]:hover:translate-x-px [@media(hover:hover)]:hover:translate-y-px [@media(hover:hover)]:hover:shadow-[2px_2px_0_0_var(--muted-foreground)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--muted-foreground)] motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0",
        minimal: "rounded-full bg-foreground text-background [@media(hover:hover)]:hover:bg-foreground/90 active:scale-[0.97]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

const backClass =
  "inline-flex h-11 shrink-0 items-center justify-center gap-1 px-3 text-sm font-medium text-muted-foreground outline-none transition-[color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:text-foreground active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-colors motion-reduce:active:scale-100";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Field = "name" | "email" | "password";
const fields: Field[] = ["name", "email", "password"];

function scorePassword(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 14) s++;
  return p ? Math.max(s, 1) : 0;
}

const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

function FloatingInput({
  label,
  trailing,
  flush,
  inputRef,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  trailing?: React.ReactNode;
  /** Label starts at the left edge, for inputs without side padding. */
  flush?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  return (
    <div className="relative">
      <input {...props} ref={inputRef} placeholder=" " className={cn(className, trailing && "pr-11")} />
      <label
        htmlFor={props.id}
        className={cn(
          "pointer-events-none absolute top-2 origin-left translate-y-1.5 scale-100 text-sm text-muted-foreground transition-[translate,scale,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] peer-focus:translate-y-0 peer-focus:scale-[0.857] peer-focus:text-foreground peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:scale-[0.857] motion-reduce:transition-colors",
          flush ? "left-0" : "left-3"
        )}
      >
        {label}
      </label>
      {trailing}
    </div>
  );
}

export function SignUpForm({
  onSubmit,
  title = "Create your account",
  description = "It only takes a minute.",
  flow = "single",
  variant = "default",
  submitLabel = "Create account",
  minPasswordLength = 8,
  showStrength = true,
  terms,
  signinHref = "#",
  loading,
  error,
  className,
  ...props
}: SignUpFormProps) {
  const id = React.useId();
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "" });
  const [touched, setTouched] = React.useState<Record<Field, boolean>>({ name: false, email: false, password: false });
  const [step, setStep] = React.useState(0);
  const [show, setShow] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const refs = {
    name: React.useRef<HTMLInputElement>(null),
    email: React.useRef<HTMLInputElement>(null),
    password: React.useRef<HTMLInputElement>(null),
  };
  const isLoading = loading ?? busy;
  const steps = flow === "steps";
  const last = step === fields.length - 1;

  const errors: Record<Field, string> = {
    name: values.name.trim().length < 2 ? "Enter your name." : "",
    email: !values.email ? "Enter your email." : !emailPattern.test(values.email) ? "Enter a valid email address." : "",
    password: !values.password
      ? "Choose a password."
      : values.password.length < minPasswordLength
        ? `Use at least ${minPasswordLength} characters.`
        : "",
  };
  const shown = (f: Field) => (touched[f] ? errors[f] : "");
  const score = scorePassword(values.password);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [f]: e.target.value }));
  const touch = (f: Field) => setTouched((t) => ({ ...t, [f]: true }));

  const focusTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    };
  }, []);

  const focusField = (f: Field, delay = 0) => {
    if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => {
      focusTimer.current = null;
      refs[f].current?.focus();
    }, delay);
  };

  const goTo = (n: number) => {
    setStep(n);
    focusField(fields[n], 60);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    if (steps && !last) {
      const f = fields[step];
      touch(f);
      if (errors[f]) return;
      goTo(step + 1);
      return;
    }
    setTouched({ name: true, email: true, password: true });
    const bad = fields.find((f) => errors[f]);
    if (bad) {
      if (steps) goTo(fields.indexOf(bad));
      else focusField(bad);
      return;
    }
    try {
      setBusy(true);
      await onSubmit?.(values);
    } finally {
      setBusy(false);
    }
  };

  const open = (i: number) => !steps || step === i;

  const field = (f: Field, i: number, props: { label: string; type?: string; autoComplete: string; trailing?: React.ReactNode }) => (
    <div
      key={f}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:duration-150",
        open(i) ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="overflow-hidden" inert={!open(i)}>
        <div className="space-y-1.5 py-1.5">
          <FloatingInput
            inputRef={refs[f]}
            id={`${id}-${f}`}
            name={f}
            type={props.type ?? "text"}
            autoComplete={props.autoComplete}
            label={props.label}
            value={values[f]}
            disabled={isLoading}
            flush={variant === "minimal"}
            aria-invalid={shown(f) ? true : undefined}
            aria-describedby={shown(f) ? `${id}-${f}-error` : f === "password" && showStrength ? `${id}-strength` : undefined}
            onChange={set(f)}
            onBlur={() => touch(f)}
            className={inputVariants({ variant })}
            trailing={props.trailing}
          />
          {shown(f) && <p id={`${id}-${f}-error`} className="text-xs text-destructive">{shown(f)}</p>}
          {f === "password" && showStrength && (
            <div id={`${id}-strength`} className="space-y-1" aria-live="polite">
              <div className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <span
                    key={n}
                    className={cn("h-1 flex-1 rounded-full bg-muted transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", n <= score && strengthColors[score])}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {score ? `Password strength: ${strengthLabels[score]}` : `Use ${minPasswordLength}+ characters, with upper and lower case, a number and a symbol.`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div data-slot="signup-form" className={cn(rootVariants({ variant }), className)} {...props}>
      {steps && (
        <div className="mb-5" aria-hidden="true">
          <div className="mb-2 flex justify-between text-xs text-muted-foreground">
            <span>Step {step + 1} of {fields.length}</span>
            <span>{Math.round(((step + 1) / fields.length) * 100)}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-250 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
              style={{ transform: `scaleX(${(step + 1) / fields.length})` }}
            />
          </div>
        </div>
      )}
      <div className="mb-5 space-y-1">
        <div role="heading" aria-level={2} className={cn("text-2xl font-semibold tracking-tight", variant === "brutalist" && "text-3xl font-black uppercase")}>
          {title}
        </div>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <form noValidate onSubmit={handleSubmit}>
        {field("name", 0, { label: "Full name", autoComplete: "name" })}
        {field("email", 1, { label: "Email", type: "email", autoComplete: "email" })}
        {field("password", 2, {
          label: "Password",
          type: show ? "text" : "password",
          autoComplete: "new-password",
          trailing: (
            <button
              type="button"
              disabled={isLoading}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              onClick={() => setShow((s) => !s)}
              className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-[color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:text-foreground active:scale-95 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-colors motion-reduce:active:scale-100"
            >
              {show ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
            </button>
          ),
        })}

        {error && (
          <p role="alert" className="mt-3 border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
        )}

        <div className="mt-4 flex gap-2">
          {steps && step > 0 && (
            <button type="button" disabled={isLoading} onClick={() => goTo(step - 1)} className={backClass}>
              <ArrowLeftIcon className="size-4" /> Back
            </button>
          )}
          <button type="submit" disabled={isLoading} className={cn(buttonVariants({ variant }), "flex-1")}>
            {isLoading && <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" />}
            {isLoading ? "Creating account..." : steps && !last ? "Continue" : submitLabel}
            {!isLoading && steps && !last && <ArrowRightIcon className="size-4" />}
          </button>
        </div>
      </form>

      {terms && <p className="mt-4 text-center text-xs text-muted-foreground">{terms}</p>}
      {signinHref && (
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a href={signinHref} className="font-medium text-foreground underline underline-offset-4 hover:text-primary">Sign in</a>
        </p>
      )}
    </div>
  );
}

export default SignUpForm;
