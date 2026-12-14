"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon, EyeIcon, GiftIcon, SpinnerIcon } from "./amazongift-icons";

export const giftAccents = {
  violet: "#8a2eff",
  amber: "#f59e0b",
  emerald: "#10b981",
  rose: "#f43f5e",
  sky: "#0ea5e9",
} as const;

export type GiftAccent = keyof typeof giftAccents;

export interface GiftCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** `redeem`: the person types a code. `reveal`: you give the code and they uncover and copy it. */
  mode?: "redeem" | "reveal";
  /** Name of the shop or service on the card. */
  brand?: string;
  /** Value of the card. */
  amount?: number;
  /** ISO currency code, for example `USD` or `EUR`. */
  currency?: string;
  /** Heading. Default is the brand, the amount and "Gift Card". */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** The code to uncover, in `reveal` mode. */
  code?: string;
  /** Number of characters in a code. Shown in groups of 4. */
  codeLength?: number;
  /** Called with the code in `redeem` mode. Throw an `Error` to show its message. */
  onRedeem?: (code: string) => void | Promise<void>;
  /** Called when the code is uncovered, in `reveal` mode. */
  onReveal?: () => void;
  /** Text of the main button in `redeem` mode. */
  buttonLabel?: string;
  /** Small print under the button. */
  note?: React.ReactNode;
  /** Colour of the button, glow and highlights. */
  accent?: GiftAccent;
}

/** Keep letters and digits, in capitals, in groups of 4 separated by dashes. */
export function formatGiftCode(input: string, length = 12) {
  const clean = input.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, length);
  return clean.replace(/(.{4})(?=.)/g, "$1-");
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

export function GiftCard({
  mode = "redeem",
  brand = "Amazon.com",
  amount = 100,
  currency = "USD",
  title,
  description,
  code = "AS25-NJZ1-KLO9",
  codeLength = 12,
  onRedeem,
  onReveal,
  buttonLabel = "Redeem gift card",
  note = "Use your code within 30 days so you don't miss out.",
  accent = "violet",
  className,
  style,
  ...props
}: GiftCardProps) {
  const id = React.useId();
  const [value, setValue] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = React.useState("");
  const [revealed, setRevealed] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const copyTimer = React.useRef<number | undefined>(undefined);
  const copyButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  // The cover leaves the page when revealed: hand focus to the copy button so keyboard users keep their place.
  React.useEffect(() => {
    if (revealed && document.activeElement === document.body) copyButtonRef.current?.focus();
  }, [revealed]);

  const money = React.useMemo(() => {
    try {
      return new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
    } catch {
      return `${currency} ${amount}`;
    }
  }, [amount, currency]);

  const heading = title ?? `${brand.replace(/\.com$/i, "")} ${money} Gift Card`;
  const lead =
    description ??
    (mode === "reveal"
      ? "Uncover your gift code, then copy it to use at checkout."
      : "Enter the code from your gift card to add it to your balance.");
  const codeText = mode === "reveal" ? formatGiftCode(code, codeLength) : value;
  const complete = value.replace(/-/g, "").length === codeLength;

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!complete) {
      setStatus("error");
      setMessage(`Enter all ${codeLength} characters of your code.`);
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      await onRedeem?.(value);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error && err.message ? err.message : "This code could not be redeemed.");
    }
  };

  const handleCopy = async () => {
    if (await copyText(codeText)) {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const reveal = () => {
    setRevealed(true);
    onReveal?.();
  };

  const button =
    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-(--gc) px-4 text-sm font-semibold text-white outline-none transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-110 active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-(--gc)/40 disabled:pointer-events-none disabled:opacity-70";

  return (
    <div
      data-slot="gift-card"
      className={cn("relative w-full max-w-sm overflow-hidden rounded-2xl border bg-card p-6 pt-10 text-card-foreground shadow-xl sm:p-8 sm:pt-12", className)}
      style={{ "--gc": giftAccents[accent], ...style } as React.CSSProperties}
      {...props}
    >
      {/* slot at the top, like a card on a lanyard */}
      <div aria-hidden="true" className="absolute left-1/2 top-3 h-2 w-14 -translate-x-1/2 rounded-full border bg-muted" />

      <div className="relative">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-(--gc)/15 text-(--gc)">
          <GiftIcon className="size-6" />
        </div>
        <div className="text-center">
          <div role="heading" aria-level={2} className="text-xl font-bold tracking-tight sm:text-2xl">{heading}</div>
          <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{lead}</p>
        </div>

        {status === "done" ? (
          <div role="status" className="mt-8 space-y-3 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckIcon className="size-6" />
            </div>
            <p className="font-semibold">{money} added to your balance</p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setValue("");
              }}
              className="text-sm font-medium text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              Redeem another card
            </button>
          </div>
        ) : (
          <form onSubmit={handleRedeem} noValidate className="mt-6 space-y-4">
            <div className="rounded-xl border bg-muted/40 p-4 shadow-inner">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium">{brand}</span>
                <span className="text-lg font-bold tabular-nums">{money}</span>
              </div>

              {mode === "redeem" ? (
                <div>
                  <label htmlFor={`${id}-code`} className="sr-only">Gift card code</label>
                  <input
                    id={`${id}-code`}
                    value={value}
                    onChange={(e) => {
                      setValue(formatGiftCode(e.target.value, codeLength));
                      if (status === "error") setStatus("idle");
                    }}
                    disabled={status === "loading"}
                    placeholder={formatGiftCode("AS25NJZ1KLO9", codeLength)}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    aria-invalid={status === "error" ? true : undefined}
                    aria-describedby={status === "error" ? `${id}-error` : undefined}
                    className="h-12 w-full rounded-lg border bg-background px-3 text-center font-mono text-lg tracking-[0.2em] outline-none transition-[box-shadow,border-color] placeholder:text-muted-foreground/60 focus-visible:border-(--gc) focus-visible:ring-[3px] focus-visible:ring-(--gc)/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20 sm:text-xl"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-lg border bg-background">
                  <div
                    aria-live="polite"
                    className={cn(
                      "flex h-12 items-center justify-center font-mono text-lg tracking-[0.2em] transition-[filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none sm:text-xl",
                      revealed ? "blur-0 select-all" : "select-none blur-sm"
                    )}
                  >
                    {revealed ? codeText : codeText.replace(/[A-Z0-9]/g, "•")}
                  </div>
                  {/* the cover that peels away */}
                  <button
                    type="button"
                    onClick={reveal}
                    tabIndex={revealed ? -1 : 0}
                    disabled={revealed}
                    className={cn(
                      "absolute inset-0 flex items-center justify-center gap-2 bg-(--gc) text-sm font-semibold text-white outline-none transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-white/70 motion-reduce:transition-none",
                      "[background-image:repeating-linear-gradient(135deg,rgb(255_255_255/0.14)_0_10px,transparent_10px_20px)]",
                      revealed ? "pointer-events-none translate-x-full opacity-0" : "translate-x-0 opacity-100"
                    )}
                  >
                    <EyeIcon className="size-4" /> Click to reveal your code
                  </button>
                </div>
              )}

              {status === "error" && (
                <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-destructive">{message}</p>
              )}
            </div>

            {mode === "redeem" ? (
              <button type="submit" disabled={status === "loading"} className={button}>
                {status === "loading" && <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-pulse" />}
                {status === "loading" ? "Redeeming..." : buttonLabel}
              </button>
            ) : (
              <button ref={copyButtonRef} type="button" disabled={!revealed} onClick={handleCopy} className={button}>
                {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
                {copied ? "Copied" : "Copy code"}
              </button>
            )}
          </form>
        )}

        {note && status !== "done" && <p className="mt-4 text-center text-xs text-muted-foreground">{note}</p>}
      </div>
    </div>
  );
}

export default GiftCard;
