"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ShieldCheckIcon, ShieldIcon, SpinnerIcon } from "./twostep-icons";

/* ------------------------------------------------------------------ */
/* OtpInput: a row of boxes for a verification code                    */
/* ------------------------------------------------------------------ */

export interface OtpInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Number of boxes. */
  length?: number;
  /** The code, for controlled use. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called once, when every box is filled. */
  onComplete?: (value: string) => void;
  /** `numeric` accepts digits only. `alphanumeric` accepts letters and digits, shown in capitals. */
  type?: "numeric" | "alphanumeric";
  /** Hide the characters, like a PIN. */
  mask?: boolean;
  /** Add a dash after every this many boxes, for example `3` for 123-456. */
  groupSize?: number;
  size?: "sm" | "default" | "lg";
  disabled?: boolean;
  /** Red boxes, and `aria-invalid` for screen readers. */
  invalid?: boolean;
  /** Focus the first empty box when it appears. */
  autoFocus?: boolean;
  /** Name of a hidden field that holds the whole code, for plain form posts. */
  name?: string;
}

const easeOut = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const boxBaseClasses =
  "rounded-lg border border-input bg-background text-center font-semibold tabular-nums shadow-xs outline-none transition-[color,box-shadow,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] caret-transparent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[filled=true]:border-foreground/30 motion-reduce:transition-none";

const boxSizeClasses: Record<NonNullable<OtpInputProps["size"]>, string> = {
  sm: "h-10 w-8 text-base",
  default: "h-12 w-10 text-xl sm:h-14 sm:w-12 sm:text-2xl",
  lg: "h-14 w-11 text-2xl sm:h-16 sm:w-14 sm:text-3xl",
};

export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  type = "numeric",
  mask = false,
  groupSize,
  size = "default",
  disabled,
  invalid,
  autoFocus,
  name,
  className,
  "aria-label": ariaLabel = "Verification code",
  ...props
}: OtpInputProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const code = (value ?? inner).slice(0, length);
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const focusTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const clean = (s: string) =>
    (type === "numeric" ? s.replace(/\D/g, "") : s.replace(/[^a-zA-Z0-9]/g, "").toUpperCase());

  const focusBox = (i: number) => {
    const n = Math.max(0, Math.min(i, length - 1));
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      focusTimerRef.current = null;
      const el = refs.current[n];
      el?.focus();
      el?.select();
    }, 0);
  };

  const commit = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
    if (next.length === length && next !== code) onComplete?.(next);
  };

  React.useEffect(() => {
    if (autoFocus) refs.current[Math.min(code.length, length - 1)]?.focus();
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (i: number, raw: string) => {
    const chars = clean(raw);
    if (!chars) {
      // a box was emptied: remove that character
      if (i < code.length) commit(code.slice(0, i) + code.slice(i + 1));
      return;
    }
    // one character replaces the box, several (autofill, paste) fill from here
    const next =
      chars.length === 1 && i < code.length
        ? code.slice(0, i) + chars + code.slice(i + 1)
        : (code.slice(0, i) + chars).slice(0, length);
    commit(next);
    focusBox(i + chars.length);
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      e.preventDefault();
      commit(code.slice(0, i - 1) + code.slice(i));
      focusBox(i - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusBox(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusBox(Math.min(i + 1, code.length));
    } else if (e.key === "Home") {
      e.preventDefault();
      focusBox(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusBox(code.length);
    }
  };

  const handlePaste = (i: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const chars = clean(e.clipboardData.getData("text"));
    if (!chars) return;
    const next = (i === 0 ? chars : code.slice(0, i) + chars).slice(0, length);
    commit(next);
    focusBox(next.length);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-slot="otp-input"
      className={cn("flex items-center justify-center gap-2", className)}
      {...props}
    >
      {Array.from({ length }, (_, i) => (
        <React.Fragment key={i}>
          <input
            ref={(el) => {
              refs.current[i] = el;
            }}
            type={mask ? "password" : "text"}
            inputMode={type === "numeric" ? "numeric" : "text"}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Character ${i + 1} of ${length}`}
            aria-invalid={invalid ? true : undefined}
            data-filled={!!code[i]}
            disabled={disabled}
            value={code[i] ?? ""}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={(e) => handlePaste(i, e)}
            onFocus={(e) => {
              // boxes after the first empty one are not reachable by click
              if (i > code.length) focusBox(code.length);
              else e.target.select();
            }}
            className={cn(boxBaseClasses, boxSizeClasses[size])}
          />
          {groupSize && (i + 1) % groupSize === 0 && i < length - 1 && (
            <span aria-hidden="true" className="w-2 text-center text-muted-foreground">–</span>
          )}
        </React.Fragment>
      ))}
      {name && <input type="hidden" name={name} value={code} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TwoStepVerification: the whole card                                 */
/* ------------------------------------------------------------------ */

export interface TwoStepVerificationProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onError"> {
  /** Called with the code. Throw, or reject, with an Error to show its message as the reason. */
  onVerify?: (code: string) => void | Promise<void>;
  /** Called when the person asks for a new code. */
  onResend?: () => void | Promise<void>;
  /** Where the code was sent, already hidden as you like, for example `+1 ••• ••• 060`. */
  destination?: string;
  length?: number;
  type?: "numeric" | "alphanumeric";
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Icon in the header. `null` hides it. */
  icon?: React.ReactNode;
  /** Seconds before "Resend code" works again. `0` turns the wait off. */
  resendSeconds?: number;
  /** Verify as soon as the last box is filled. When off, a Verify button is shown. */
  autoSubmit?: boolean;
  /** Put the cursor in the first box when the card appears. Turn it off when the card is not the main thing on the page. */
  autoFocus?: boolean;
  /** Text under the heading once the code is accepted. */
  successMessage?: React.ReactNode;
  variant?: "card" | "plain";
}

const rootBaseClasses = "w-full max-w-sm text-center text-foreground";

const rootVariantClasses: Record<NonNullable<TwoStepVerificationProps["variant"]>, string> = {
  card: "rounded-2xl border bg-card p-6 shadow-lg sm:p-8",
  plain: "",
};

const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function TwoStepVerification({
  onVerify,
  onResend,
  destination,
  length = 6,
  type = "numeric",
  title = "Two-step verification",
  description,
  icon,
  resendSeconds = 30,
  autoSubmit = true,
  autoFocus = true,
  successMessage = "Your identity is confirmed.",
  variant = "card",
  className,
  ...props
}: TwoStepVerificationProps) {
  const [code, setCode] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "verifying" | "verified" | "error">("idle");
  const [reason, setReason] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [cooldown, setCooldown] = React.useState(resendSeconds);
  const [attempt, setAttempt] = React.useState(0);
  const messageId = React.useId();
  const verifying = status === "verifying";

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [cooldown]);

  const verify = async (value: string) => {
    if (verifying || value.length !== length) return;
    setStatus("verifying");
    setReason("");
    setNotice("");
    try {
      await onVerify?.(value);
      setStatus("verified");
    } catch (err) {
      setReason(err instanceof Error && err.message ? err.message : "That code is not correct. Try again.");
      setStatus("error");
      setCode("");
      setAttempt((a) => a + 1); // new boxes, focus on the first one
    }
  };

  const resend = async () => {
    if (cooldown > 0 || verifying) return;
    setCooldown(resendSeconds);
    setCode("");
    setReason("");
    setNotice("");
    setStatus("idle");
    setAttempt((a) => a + 1);
    try {
      await onResend?.();
      setNotice("We sent you a new code.");
    } catch (err) {
      setReason(err instanceof Error && err.message ? err.message : "Could not send a new code. Try again.");
      setStatus("error");
    }
  };

  if (status === "verified") {
    return (
      <div data-slot="two-step-verification" className={cn(rootBaseClasses, rootVariantClasses[variant], className)} {...props}>
        <div
          role="status"
          className={cn(
            "space-y-3 transition-[opacity,transform] duration-200 starting:scale-95 starting:opacity-0 motion-reduce:starting:scale-100",
            easeOut
          )}
        >
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheckIcon className="size-7" />
          </div>
          <div role="heading" aria-level={2} className="text-xl font-semibold tracking-tight">Verified</div>
          <p className="text-sm text-muted-foreground">{successMessage}</p>
        </div>
      </div>
    );
  }

  const headerIcon = icon === undefined ? <ShieldIcon className="size-6" /> : icon;

  return (
    <div data-slot="two-step-verification" className={cn(rootBaseClasses, rootVariantClasses[variant], className)} {...props}>
      {headerIcon && (
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl border bg-muted text-foreground">
          {headerIcon}
        </div>
      )}
      <div role="heading" aria-level={2} className="text-xl font-semibold tracking-tight">{title}</div>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {description ??
          (destination ? (
            <>We sent a {length}-character code to <span className="font-medium text-foreground">{destination}</span>.</>
          ) : (
            <>Enter the {length}-character code we sent you.</>
          ))}
      </p>

      <form
        className="mt-6 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          verify(code);
        }}
      >
        <OtpInput
          key={attempt}
          length={length}
          type={type}
          value={code}
          onChange={setCode}
          onComplete={autoSubmit ? verify : undefined}
          disabled={verifying}
          invalid={status === "error"}
          autoFocus={autoFocus || attempt > 0}
          size={length > 6 ? "sm" : "default"}
          aria-describedby={messageId}
        />

        <div id={messageId} className="min-h-5 text-sm" aria-live="polite">
          {status === "error" && (
            <p
              role="alert"
              className={cn(
                "text-destructive transition-[opacity,transform] duration-150 starting:translate-y-1 starting:opacity-0 motion-reduce:starting:translate-y-0",
                easeOut
              )}
            >
              {reason}
            </p>
          )}
          {status !== "error" && notice && (
            <p
              className={cn(
                "text-muted-foreground transition-[opacity,transform] duration-150 starting:translate-y-1 starting:opacity-0 motion-reduce:starting:translate-y-0",
                easeOut
              )}
            >
              {notice}
            </p>
          )}
          {verifying && (
            <p
              className={cn(
                "inline-flex items-center gap-2 text-muted-foreground transition-[opacity,transform] duration-150 starting:translate-y-1 starting:opacity-0 motion-reduce:starting:translate-y-0",
                easeOut
              )}
            >
              <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" /> Checking your code...
            </p>
          )}
        </div>

        {!autoSubmit && (
          <button
            type="submit"
            disabled={verifying || code.length !== length}
            className={cn(
              "inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-[color,background-color,transform] duration-150 [@media(hover:hover)]:hover:bg-primary/90 active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100",
              easeOut
            )}
          >
            Verify
          </button>
        )}
      </form>

      <p className="mt-5 text-sm text-muted-foreground">
        Didn&apos;t get a code?{" "}
        <button
          type="button"
          onClick={resend}
          disabled={cooldown > 0 || verifying}
          className={cn(
            "cursor-pointer rounded font-medium text-foreground underline underline-offset-4 outline-none transition-[color,transform] duration-150 [@media(hover:hover)]:hover:text-primary active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline motion-reduce:transition-none motion-reduce:active:scale-100",
            easeOut
          )}
        >
          {cooldown > 0 ? `Resend in ${formatTime(cooldown)}` : "Resend code"}
        </button>
      </p>
    </div>
  );
}

export default TwoStepVerification;
