"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* --------------------------------- Icons ----------------------------------- */

type IconProps = React.SVGProps<SVGSVGElement>;
const base = (p: IconProps) => ({ "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...p });

const KeyIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="8" cy="15" r="4" />
    <path d="m11 12 9-9m-3 3 3 3m-6-6 2 2" />
  </svg>
);
const MailCheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" />
    <path d="m22 7-10 6L2 7M16 19l2 2 4-4" />
  </svg>
);
const ShieldIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const ArrowLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M19 12H5m7-7-7 7 7 7" />
  </svg>
);
const EyeIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.9 5.2A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.1 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7c1.8 0 3.4-.5 4.8-1.2M3 3l18 18M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);
const SpinnerIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M21 12a9 9 0 1 1-6.2-8.6" />
  </svg>
);
const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);

/* --------------------------------- Shared ---------------------------------- */

const rootVariants = cva("w-full max-w-[380px] text-card-foreground", {
  variants: {
    variant: {
      card: "space-y-6 rounded-xl border bg-card p-6 shadow-lg",
      plain: "space-y-6",
    },
  },
  defaultVariants: { variant: "card" },
});

type Variant = "card" | "plain";

const inputClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] motion-reduce:transition-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40";

const buttonClass =
  "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-[color,background-color,transform] duration-150 ease-out hover:bg-primary/90 motion-safe:active:scale-[0.98] motion-reduce:transition-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-70";

const linkButtonClass =
  "cursor-pointer rounded-sm font-medium text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60 disabled:hover:text-foreground";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Spin = () => <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" />;

interface HeaderProps {
  icon: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  headingRef?: React.Ref<HTMLDivElement>;
}

/** Icon, title and text. The title is a `div` with `role="heading"`, so the page keeps its own heading order. */
function Header({ icon, title, description, headingRef }: HeaderProps) {
  return (
    <div className="space-y-3 text-center">
      {icon && <div className="mx-auto inline-flex size-10 items-center justify-center rounded-lg border bg-muted text-foreground [&_svg]:size-5">{icon}</div>}
      <div>
        <div ref={headingRef} tabIndex={-1} role="heading" aria-level={2} className="text-2xl font-semibold tracking-tight outline-none">
          {title}
        </div>
        {description && <p className="mt-1 text-pretty text-sm text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}

function BackLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return null;
  return (
    <a href={href} className="mx-auto flex w-fit items-center gap-1.5 rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none">
      <ArrowLeftIcon className="size-4" />
      {children}
    </a>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-xs text-destructive">
      {children}
    </p>
  );
}

/** Counts down from `seconds`. Call `restart()` to begin again. */
function useCountdown(seconds: number, startNow = true) {
  const [left, setLeft] = React.useState(startNow ? seconds : 0);
  React.useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return { left, restart: () => setLeft(seconds) };
}

/* ---------------------------- ForgotPasswordForm --------------------------- */

export interface ForgotPasswordFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "title"> {
  /** Called with the email. Return a promise to show a waiting state; throw to show an error under the field. */
  onSubmit?: (email: string) => void | Promise<void>;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Icon in the header. Pass `null` to hide it. */
  icon?: React.ReactNode;
  submitLabel?: string;
  /** Link back to the sign-in page. Pass an empty string to hide it. */
  backHref?: string;
  backLabel?: string;
  /** Seconds to wait before the link can send the email again. */
  resendSeconds?: number;
  variant?: Variant;
}

/** Step one asks for the email. After it is sent, the same card says to check the inbox and offers to send again. */
export function ForgotPasswordForm({
  onSubmit,
  title = "Forgot your password?",
  description = "Enter your email and we will send you a link to reset it.",
  icon,
  submitLabel = "Send reset link",
  backHref = "#",
  backLabel = "Back to sign in",
  resendSeconds = 30,
  variant = "card",
  className,
  ...props
}: ForgotPasswordFormProps) {
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [touched, setTouched] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [failed, setFailed] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [resent, setResent] = React.useState(false);
  const heading = React.useRef<HTMLDivElement>(null);
  const { left, restart } = useCountdown(resendSeconds, false);

  const error = !email ? "Enter your email." : !emailPattern.test(email) ? "Enter a valid email address." : "";
  const shown = touched && error ? error : failed;

  // Move focus to the new title when the card changes, so screen reader and keyboard users do not lose their place.
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [sent]);

  const send = async () => {
    setBusy(true);
    setFailed("");
    try {
      await onSubmit?.(email);
      setSent(true);
      restart();
      return true;
    } catch (e) {
      setFailed(e instanceof Error && e.message ? e.message : "We could not send the email. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-slot="forgot-password-form" className={cn(rootVariants({ variant }), className)} {...props}>
      {sent ? (
        <>
          <Header headingRef={heading} icon={icon === undefined ? <MailCheckIcon /> : icon} title="Check your email" description={<>We sent a reset link to <strong className="font-medium text-foreground">{email}</strong>. It can take a minute to arrive.</>} />
          <p role="status" className="min-h-5 text-center text-sm text-muted-foreground">
            {resent ? "We sent it again." : ""}
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Did not get it? Check your spam folder or{" "}
            <button
              type="button"
              disabled={left > 0 || busy}
              onClick={async () => setResent(await send())}
              className={linkButtonClass}
            >
              {left > 0 ? `send again in ${left}s` : busy ? "sending…" : "send again"}
            </button>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setResent(false);
              setTouched(false);
            }}
            className="mx-auto block cursor-pointer rounded-sm text-sm text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Use a different email
          </button>
          <BackLink href={backHref}>{backLabel}</BackLink>
        </>
      ) : (
        <>
          <Header headingRef={heading} icon={icon === undefined ? <KeyIcon /> : icon} title={title} description={description} />
          <form
            noValidate
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setTouched(true);
              if (error || busy) return;
              await send();
            }}
          >
            <div className="space-y-2">
              <label htmlFor={`${id}-email`} className="text-sm font-medium">
                Email
              </label>
              <input
                id={`${id}-email`}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={email}
                disabled={busy}
                aria-invalid={shown ? true : undefined}
                aria-describedby={shown ? `${id}-error` : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFailed("");
                }}
                onBlur={() => setTouched(true)}
                className={inputClass}
              />
              {shown && <ErrorText id={`${id}-error`}>{shown}</ErrorText>}
            </div>
            <button type="submit" disabled={busy} className={buttonClass}>
              {busy && <Spin />}
              {busy ? "Sending…" : submitLabel}
            </button>
          </form>
          <BackLink href={backHref}>{backLabel}</BackLink>
        </>
      )}
    </div>
  );
}

/* ---------------------------- ForgotPasswordCode --------------------------- */

export interface ForgotPasswordCodeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "title"> {
  /** Called with the code once all digits are entered. Return a promise to show a waiting state; throw to show an error. */
  onVerify?: (code: string) => void | Promise<void>;
  /** Called when the user asks for a new code. */
  onResend?: () => void | Promise<void>;
  /** The email the code was sent to, shown in the text. */
  email?: string;
  length?: number;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  submitLabel?: string;
  backHref?: string;
  backLabel?: string;
  resendSeconds?: number;
  variant?: Variant;
}

/** One box per digit. Typing moves on, Backspace moves back, the arrow keys move around, and a pasted code fills every box. */
export function ForgotPasswordCode({
  onVerify,
  onResend,
  email,
  length = 6,
  title = "Enter the code",
  icon,
  submitLabel = "Verify code",
  backHref = "#",
  backLabel = "Back to sign in",
  resendSeconds = 30,
  variant = "card",
  className,
  ...props
}: ForgotPasswordCodeProps) {
  const id = React.useId();
  const [digits, setDigits] = React.useState<string[]>(() => Array(length).fill(""));
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [note, setNote] = React.useState("");
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const { left, restart } = useCountdown(resendSeconds);
  const noteTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(noteTimer.current), []);

  const refocus = React.useRef(false);
  // The boxes are disabled while the request runs, so focus the first one after they are enabled again.
  React.useEffect(() => {
    if (!busy && refocus.current) {
      refocus.current = false;
      refs.current[0]?.focus();
    }
  }, [busy]);

  const code = digits.join("");
  const focusAt = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const fill = (start: number, text: string) => {
    const clean = text.replace(/\D/g, "");
    if (!clean) return;
    setError("");
    setDigits((prev) => {
      const next = [...prev];
      for (let k = 0; k < clean.length && start + k < length; k++) next[start + k] = clean[k];
      return next;
    });
    focusAt(Math.min(start + clean.length, length - 1));
  };

  const verify = async () => {
    if (code.length < length) {
      setError(`Enter all ${length} digits.`);
      return;
    }
    setBusy(true);
    setError("");
    try {
      await onVerify?.(code);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "That code is not right. Please try again.");
      setDigits(Array(length).fill(""));
      refocus.current = true;
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-slot="forgot-password-code" className={cn(rootVariants({ variant }), className)} {...props}>
      <Header
        icon={icon === undefined ? <ShieldIcon /> : icon}
        title={title}
        description={<>We sent a {length}-digit code{email ? <> to <strong className="font-medium text-foreground">{email}</strong></> : null}. It expires in 10 minutes.</>}
      />
      <form
        noValidate
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void verify();
        }}
      >
        <div role="group" aria-labelledby={`${id}-label`} className="space-y-2">
          <span id={`${id}-label`} className="sr-only">
            Verification code
          </span>
          <div className="flex justify-center gap-2">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={d}
                disabled={busy}
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                maxLength={length}
                aria-label={`Digit ${i + 1} of ${length}`}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                onFocus={(e) => e.target.select()}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  if (v.length > 1) return fill(i, v);
                  setError("");
                  setDigits((prev) => prev.map((x, k) => (k === i ? v : x)));
                  if (v) focusAt(i + 1);
                }}
                onPaste={(e) => {
                  e.preventDefault();
                  fill(i, e.clipboardData.getData("text"));
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !digits[i]) {
                    e.preventDefault();
                    focusAt(i - 1);
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    focusAt(i - 1);
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    focusAt(i + 1);
                  }
                }}
                className={cn(inputClass, "h-12 min-w-0 flex-1 px-0 text-center text-lg font-semibold tabular-nums")}
              />
            ))}
          </div>
          <div className="min-h-4">{error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}</div>
        </div>
        <button type="submit" disabled={busy} className={buttonClass}>
          {busy && <Spin />}
          {busy ? "Checking…" : submitLabel}
        </button>
      </form>
      <p role="status" className="text-center text-sm text-muted-foreground">
        {note || (
          <>
            Did not get a code?{" "}
            <button
              type="button"
              disabled={left > 0}
              onClick={async () => {
                try {
                  await onResend?.();
                } catch (e) {
                  setError(e instanceof Error && e.message ? e.message : "We could not send a new code. Please try again.");
                  return;
                }
                restart();
                setNote("A new code is on its way.");
                clearTimeout(noteTimer.current);
                noteTimer.current = setTimeout(() => setNote(""), 4000);
              }}
              className={linkButtonClass}
            >
              {left > 0 ? `Resend in ${left}s` : "Resend"}
            </button>
          </>
        )}
      </p>
      <BackLink href={backHref}>{backLabel}</BackLink>
    </div>
  );
}

/* ----------------------------- ResetPasswordForm --------------------------- */

export interface ResetPasswordFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "title"> {
  /** Called with the new password. Return a promise to show a waiting state; throw to show an error. */
  onSubmit?: (password: string) => void | Promise<void>;
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  submitLabel?: string;
  /** Shortest allowed password. */
  minLength?: number;
  /** Where the "Back to sign in" link on the done screen goes. */
  signInHref?: string;
  variant?: Variant;
}

function score(pw: string, min: number) {
  const rules = [
    { ok: pw.length >= min, label: `At least ${min} characters` },
    { ok: /[a-z]/.test(pw) && /[A-Z]/.test(pw), label: "Upper and lower case letters" },
    { ok: /\d/.test(pw), label: "A number" },
    { ok: /[^A-Za-z0-9]/.test(pw), label: "A symbol" },
  ];
  return { rules, points: rules.filter((r) => r.ok).length };
}

const strengthNames = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["bg-destructive", "bg-destructive", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

/** New password and confirmation, with a strength bar and a checklist. After it is saved, it shows a done screen. */
export function ResetPasswordForm({
  onSubmit,
  title = "Set a new password",
  description = "Choose a strong password you have not used before.",
  icon,
  submitLabel = "Reset password",
  minLength = 8,
  signInHref = "#",
  variant = "card",
  className,
  ...props
}: ResetPasswordFormProps) {
  const id = React.useId();
  const [pw, setPw] = React.useState("");
  const [again, setAgain] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [touched, setTouched] = React.useState({ pw: false, again: false });
  const [busy, setBusy] = React.useState(false);
  const [failed, setFailed] = React.useState("");
  const [done, setDone] = React.useState(false);
  const heading = React.useRef<HTMLDivElement>(null);

  const { rules, points } = score(pw, minLength);
  const pwError = !pw ? "Enter a new password." : pw.length < minLength ? `Use at least ${minLength} characters.` : "";
  const againError = !again ? "Repeat the password." : again !== pw ? "The passwords do not match." : "";
  const showPw = touched.pw && pwError;
  const showAgain = touched.again && againError;

  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [done]);

  const toggle = (
    <button
      type="button"
      aria-label={show ? "Hide passwords" : "Show passwords"}
      aria-pressed={show}
      onClick={() => setShow((s) => !s)}
      className="absolute right-1.5 top-1/2 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {show ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
    </button>
  );

  if (done) {
    return (
      <div data-slot="reset-password-form" className={cn(rootVariants({ variant }), className)} {...props}>
        <Header
          headingRef={heading}
          icon={<CheckIcon className="text-emerald-600 dark:text-emerald-400" />}
          title="Password updated"
          description="You can now sign in with your new password."
        />
        <a href={signInHref} className={cn(buttonClass, "no-underline")}>
          Back to sign in
        </a>
      </div>
    );
  }

  return (
    <div data-slot="reset-password-form" className={cn(rootVariants({ variant }), className)} {...props}>
      <Header icon={icon === undefined ? <KeyIcon /> : icon} title={title} description={description} />
      <form
        noValidate
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setTouched({ pw: true, again: true });
          if (pwError || againError || busy) return;
          setBusy(true);
          setFailed("");
          try {
            await onSubmit?.(pw);
            setDone(true);
          } catch (err) {
            setFailed(err instanceof Error && err.message ? err.message : "We could not update the password. Please try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="space-y-2">
          <label htmlFor={`${id}-pw`} className="text-sm font-medium">
            New password
          </label>
          <div className="relative">
            <input
              id={`${id}-pw`}
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={pw}
              disabled={busy}
              aria-invalid={showPw ? true : undefined}
              aria-describedby={`${id}-rules${showPw ? ` ${id}-pw-error` : ""}`}
              onChange={(e) => setPw(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, pw: true }))}
              className={cn(inputClass, "pr-10")}
            />
            {toggle}
          </div>
          {showPw && <ErrorText id={`${id}-pw-error`}>{pwError}</ErrorText>}

          <div aria-hidden="true" className="flex gap-1">
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={cn("h-1 flex-1 rounded-full bg-muted transition-colors motion-reduce:transition-none", pw && points >= n && strengthColors[points])} />
            ))}
          </div>
          <div id={`${id}-rules`}>
            <p aria-live="polite" className="text-xs text-muted-foreground">
              Strength: <span className="font-medium text-foreground">{pw ? strengthNames[points] : "—"}</span>
            </p>
            <ul className="mt-2 grid gap-1 text-xs">
              {rules.map((r) => (
                <li key={r.label} className={cn("flex items-center gap-1.5", r.ok ? "text-foreground" : "text-muted-foreground")}>
                  <CheckIcon className={cn("size-3.5 shrink-0", r.ok ? "text-emerald-600 dark:text-emerald-400" : "opacity-30")} />
                  {r.label}
                  <span className="sr-only">{r.ok ? " (done)" : " (not yet)"}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor={`${id}-again`} className="text-sm font-medium">
            Confirm password
          </label>
          <input
            id={`${id}-again`}
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={again}
            disabled={busy}
            aria-invalid={showAgain ? true : undefined}
            aria-describedby={showAgain ? `${id}-again-error` : undefined}
            onChange={(e) => setAgain(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, again: true }))}
            className={inputClass}
          />
          {showAgain && <ErrorText id={`${id}-again-error`}>{againError}</ErrorText>}
        </div>

        {failed && (
          <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {failed}
          </p>
        )}
        <button type="submit" disabled={busy} className={buttonClass}>
          {busy && <Spin />}
          {busy ? "Saving…" : submitLabel}
        </button>
      </form>
    </div>
  );
}

export { rootVariants as forgotPasswordVariants };
export default ForgotPasswordForm;
