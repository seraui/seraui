"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, CheckIcon, MailIcon, SpinnerIcon } from "./waitlist-icons";

export interface NewsletterValues {
  email: string;
  /** Only when `collectName` is on. */
  name?: string;
  /** Ids of the chosen topics. Only when `topics` is set. */
  topics?: string[];
}

export interface NewsletterTopic {
  id: string;
  label: string;
}

export interface NewsletterSignupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "title"> {
  /** Called with the values once they pass the checks. Throw, or reject, to show `errorMessage`. */
  onSubmit?: (values: NewsletterValues) => void | Promise<void>;
  /** `card`: a bordered card. `inline`: one pill-shaped row, for footers. `hero`: a large centred section. */
  variant?: "card" | "inline" | "hero";
  title?: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  buttonLabel?: string;
  /** Ask for a name before the email. */
  collectName?: boolean;
  /** Topics the person can choose. Chosen ids are sent as `topics`. */
  topics?: NewsletterTopic[];
  /** Ask for consent with a checkbox before sending. Pass the label text. */
  consent?: React.ReactNode;
  /** Social proof line, for example `{ count: "10k+", label: "readers" }`. */
  socialProof?: { count: string; label: string };
  /** Small print under the form. */
  note?: React.ReactNode;
  successTitle?: React.ReactNode;
  successMessage?: React.ReactNode;
  /** Message shown when `onSubmit` throws. */
  errorMessage?: string;
  /** Show a spinner and disable the form. Without this, an async `onSubmit` sets it for you. */
  loading?: boolean;
}

const variantClasses: Record<NonNullable<NewsletterSignupProps["variant"]>, string> = {
  card: "max-w-sm rounded-xl border bg-card p-6 shadow-sm",
  inline: "max-w-lg",
  hero: "relative max-w-3xl overflow-hidden rounded-3xl border bg-card px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-destructive/20";

const initials = ["A", "M", "J", "S"];
const gradients = [
  "from-pink-500 to-rose-500",
  "from-sky-500 to-indigo-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
];

function SuccessBadge() {
  return (
    <div
      className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 transition-[scale,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-[0.92] starting:opacity-0 motion-reduce:starting:scale-100 dark:text-emerald-400"
    >
      <CheckIcon className="size-6" />
    </div>
  );
}

export function NewsletterSignup({
  onSubmit,
  variant = "card",
  title = "Subscribe to the newsletter",
  description = "Get the latest updates straight to your inbox. No spam, unsubscribe at any time.",
  placeholder = "you@example.com",
  buttonLabel = "Subscribe",
  collectName = false,
  topics,
  consent,
  socialProof,
  note,
  successTitle = "You're on the list!",
  successMessage = "Check your inbox to confirm your email address.",
  errorMessage = "Something went wrong. Please try again.",
  loading,
  className,
  ...props
}: NewsletterSignupProps) {
  const id = React.useId();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [chosen, setChosen] = React.useState<string[]>([]);
  const [agreed, setAgreed] = React.useState(false);
  const [touched, setTouched] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const consentRef = React.useRef<HTMLInputElement>(null);
  const justResetRef = React.useRef(false);
  const isLoading = loading ?? busy;
  const compact = variant === "inline" || variant === "hero";

  React.useEffect(() => {
    if (!done && justResetRef.current) {
      justResetRef.current = false;
      (collectName ? nameRef.current : emailRef.current)?.focus();
    }
  }, [done, collectName]);

  const emailError = !email.trim() ? "Enter your email." : !emailPattern.test(email.trim()) ? "Enter a valid email address." : "";
  const consentError = consent && !agreed ? "Please accept to continue." : "";
  const showError = touched ? emailError || consentError : "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    // Hidden field that only bots fill in: pretend it worked.
    const trap = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value;
    if (trap) {
      setDone(true);
      return;
    }
    setTouched(true);
    setFailed(false);
    if (emailError) {
      emailRef.current?.focus();
      return;
    }
    if (consentError) {
      consentRef.current?.focus();
      return;
    }
    try {
      setBusy(true);
      await onSubmit?.({
        email: email.trim(),
        ...(collectName ? { name: name.trim() } : {}),
        ...(topics ? { topics: chosen } : {}),
      });
      setDone(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    justResetRef.current = true;
    setDone(false);
    setEmail("");
    setName("");
    setChosen([]);
    setAgreed(false);
    setTouched(false);
    setFailed(false);
  };

  const toggleTopic = (t: string) => setChosen((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]));

  // Success view
  if (done) {
    return (
      <div data-slot="newsletter-signup" className={cn("w-full text-foreground", variantClasses[variant], "text-center", className)} {...props}>
        <div
          role="status"
          className="space-y-3 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:translate-y-1 starting:opacity-0 motion-reduce:starting:translate-y-0"
        >
          <SuccessBadge />
          <div role="heading" aria-level={2} className="text-lg font-semibold tracking-tight">{successTitle}</div>
          <p className="text-sm text-muted-foreground">{successMessage}</p>
          <button
            type="button"
            onClick={reset}
            className="text-sm font-medium text-muted-foreground underline-offset-4 outline-none transition-colors duration-150 hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Use another email
          </button>
        </div>
      </div>
    );
  }

  const submitButton = (
    <button
      type="submit"
      disabled={isLoading}
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-70 disabled:active:scale-100 motion-reduce:active:scale-100 [@media(hover:hover)]:hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50",
        compact ? "rounded-full" : "w-full rounded-md"
      )}
    >
      {isLoading ? <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" /> : null}
      {isLoading ? "Subscribing..." : buttonLabel}
      {!isLoading && <ArrowRightIcon className="size-4" />}
    </button>
  );

  const emailField = (
    <div className={cn("relative", compact && "min-w-0 flex-1")}>
      {compact && <MailIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />}
      <input
        ref={emailRef}
        id={`${id}-email`}
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        aria-label="Email address"
        placeholder={placeholder}
        value={email}
        disabled={isLoading}
        aria-invalid={showError && emailError ? true : undefined}
        aria-describedby={showError && emailError ? `${id}-error` : undefined}
        onChange={(e) => {
          setEmail(e.target.value);
          setFailed(false);
        }}
        onBlur={() => email && setTouched(true)}
        className={cn(inputClass, compact && "h-11 rounded-full border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0")}
      />
    </div>
  );

  return (
    <div data-slot="newsletter-signup" className={cn("w-full text-foreground", variantClasses[variant], className)} {...props}>
      <div className="relative">
        {variant === "card" && (
          <div className="mb-4 flex size-10 items-center justify-center rounded-lg border bg-muted text-foreground">
            <MailIcon className="size-5" />
          </div>
        )}
        <div className={cn(variant === "inline" ? "mb-3" : "mb-5", "space-y-1.5")}>
          <div
            role="heading"
            aria-level={2}
            className={cn("font-semibold tracking-tight", variant === "hero" ? "text-3xl sm:text-4xl" : variant === "inline" ? "text-base" : "text-xl")}
          >
            {title}
          </div>
          {description && (
            <p className={cn("text-muted-foreground", variant === "hero" ? "mx-auto max-w-xl text-base sm:text-lg" : "text-sm")}>{description}</p>
          )}
        </div>

        <form noValidate onSubmit={handleSubmit} className={cn("space-y-3", variant === "hero" && "mx-auto max-w-lg text-left")}>
          {/* Honeypot: hidden from people and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          {collectName && (
            <input
              ref={nameRef}
              name="name"
              type="text"
              autoComplete="name"
              aria-label="Your name"
              placeholder="Your name"
              value={name}
              disabled={isLoading}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          )}

          {compact ? (
            <div className="flex flex-col gap-2 rounded-3xl border bg-background/80 p-1.5 shadow-xs backdrop-blur focus-within:ring-[3px] focus-within:ring-ring/40 sm:flex-row sm:items-center sm:rounded-full">
              {emailField}
              {submitButton}
            </div>
          ) : (
            emailField
          )}

          {topics && topics.length > 0 && (
            <fieldset className="space-y-2">
              <legend className="text-xs font-medium text-muted-foreground">Pick your topics</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => {
                  const on = chosen.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={on}
                      disabled={isLoading}
                      onClick={() => toggleTopic(t.id)}
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium outline-none transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60 disabled:active:scale-100 motion-reduce:active:scale-100",
                        on
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background text-muted-foreground [@media(hover:hover)]:hover:bg-accent [@media(hover:hover)]:hover:text-accent-foreground"
                      )}
                    >
                      {on && <CheckIcon className="size-3" />}
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {consent && (
            <label className="flex cursor-pointer items-start gap-2 text-xs text-muted-foreground">
              <input
                ref={consentRef}
                type="checkbox"
                checked={agreed}
                disabled={isLoading}
                aria-invalid={showError && !emailError && consentError ? true : undefined}
                aria-describedby={showError && !emailError && consentError ? `${id}-error` : undefined}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary"
              />
              <span>{consent}</span>
            </label>
          )}

          {showError && <p id={`${id}-error`} className="text-xs text-destructive">{showError}</p>}
          {failed && (
            <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{errorMessage}</p>
          )}

          {!compact && submitButton}
        </form>

        {note && <p className={cn("mt-3 text-xs text-muted-foreground", variant !== "inline" && "text-center")}>{note}</p>}

        {socialProof && (
          <div className={cn("mt-6 flex items-center gap-3", variant === "hero" ? "justify-center" : "justify-start")}>
            <div className="flex -space-x-2" aria-hidden="true">
              {initials.map((c, i) => (
                <span
                  key={c}
                  className={cn("flex size-8 items-center justify-center rounded-full bg-gradient-to-br text-xs font-semibold text-white ring-2 ring-card", gradients[i])}
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{socialProof.count}</span> {socialProof.label}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default NewsletterSignup;
