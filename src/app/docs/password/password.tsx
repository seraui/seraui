"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A password field with a show / hide button, an optional Caps Lock warning,
// and an optional strength meter with a requirements checklist.

const svg = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const EyeIcon = () => (
  <svg {...svg}>
    <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg {...svg}>
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="m2 2 20 20" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svg} strokeWidth={2.5}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const DotIcon = () => (
  <svg {...svg}>
    <circle cx="12" cy="12" r="3" fill="currentColor" />
  </svg>
);
const AlertIcon = () => (
  <svg {...svg}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4M12 17h.01" />
  </svg>
);

// ---- strength ---------------------------------------------------------

export type PasswordRule = { id: string; label: string; test: (value: string) => boolean };

export const defaultPasswordRules: PasswordRule[] = [
  { id: "length", label: "At least 8 characters", test: (v) => v.length >= 8 },
  { id: "number", label: "At least 1 number", test: (v) => /\d/.test(v) },
  { id: "lower", label: "At least 1 lowercase letter", test: (v) => /[a-z]/.test(v) },
  { id: "upper", label: "At least 1 uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { id: "special", label: "At least 1 special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

const levels = [
  { label: "Too weak", bar: "bg-destructive", text: "text-destructive" },
  { label: "Weak", bar: "bg-destructive", text: "text-destructive" },
  { label: "Fair", bar: "bg-warning", text: "text-warning" },
  { label: "Good", bar: "bg-info", text: "text-info" },
  { label: "Strong", bar: "bg-success", text: "text-success" },
];

/** Score 0–4 from how many rules pass. */
export function getPasswordStrength(value: string, rules: PasswordRule[] = defaultPasswordRules) {
  const passed = rules.filter((r) => r.test(value)).length;
  const score = value && rules.length ? Math.round((passed / rules.length) * 4) : 0;
  return { score, passed, total: rules.length, ...levels[score] };
}

export function PasswordStrength({
  value,
  rules = defaultPasswordRules,
  showRules = true,
  className,
  id,
}: {
  value: string;
  rules?: PasswordRule[];
  showRules?: boolean;
  className?: string;
  id?: string;
}) {
  const strength = getPasswordStrength(value, rules);

  return (
    <div id={id} data-slot="password-strength" className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-1.5">
        <div className="flex gap-1" aria-hidden>
          {[1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none",
                value && strength.score >= step ? strength.bar : "bg-muted dark:bg-secondary"
              )}
            />
          ))}
        </div>
        <p className="flex justify-between text-xs" aria-live="polite">
          <span className="text-muted-foreground">Password strength</span>
          <span className={cn("font-medium", value ? strength.text : "text-muted-foreground")}>
            {value ? strength.label : "Not entered"}
          </span>
        </p>
      </div>
      {showRules && (
        <ul className="flex flex-col gap-1.5 text-sm" aria-label="Password requirements">
          {rules.map((rule) => {
            const ok = rule.test(value);
            return (
              <li
                key={rule.id}
                className={cn(
                  "flex items-center gap-2 transition-colors motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
                  ok ? "text-success" : "text-muted-foreground"
                )}
              >
                {ok ? <CheckIcon /> : <DotIcon />}
                <span>{rule.label}</span>
                <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// ---- input --------------------------------------------------------------

export const passwordInputVariants = cva(
  "relative flex w-full min-w-0 items-center rounded-lg border border-input bg-background text-title transition-[color,box-shadow,border-color] focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/20 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-destructive/20 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 motion-reduce:transition-none dark:bg-input/30",
  {
    variants: {
      size: {
        sm: "h-8 pl-2.5 text-sm",
        default: "h-10 pl-3 text-sm",
        lg: "h-12 pl-4 text-base",
      },
    },
    defaultVariants: { size: "default" },
  }
);

export type PasswordInputProps = Omit<React.ComponentProps<"input">, "size" | "type"> &
  VariantProps<typeof passwordInputVariants> & {
    /** Show a strength meter and requirements under the field. */
    showStrength?: boolean;
    /** Rules for the strength meter. */
    rules?: PasswordRule[];
    /** Warn when Caps Lock is on while typing. Default true. */
    capsLockWarning?: boolean;
    /** Class for the outer wrapper (the input itself takes `className`). */
    wrapperClassName?: string;
  };

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      size,
      showStrength = false,
      rules,
      capsLockWarning = true,
      className,
      wrapperClassName,
      value: valueProp,
      defaultValue,
      onChange,
      onKeyDown,
      onKeyUp,
      onBlur,
      disabled,
      id: idProp,
      ...props
    },
    ref
  ) {
    const [visible, setVisible] = React.useState(false);
    const [capsLock, setCapsLock] = React.useState(false);
    const [inner, setInner] = React.useState(String(defaultValue ?? ""));
    const value = valueProp !== undefined ? String(valueProp) : inner;
    const autoId = React.useId();
    const id = idProp ?? autoId;
    const strengthId = `${id}-strength`;
    const capsId = `${id}-caps`;

    const describedBy =
      [props["aria-describedby"], showStrength && strengthId, capsLock && capsId]
        .filter(Boolean)
        .join(" ") || undefined;

    const checkCaps = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (capsLockWarning) setCapsLock(event.getModifierState("CapsLock"));
    };

    return (
      <div data-slot="password-input" className={cn("flex w-full flex-col gap-2", wrapperClassName)}>
        <div className={passwordInputVariants({ size })}>
          <input
            ref={ref}
            id={id}
            type={visible ? "text" : "password"}
            autoComplete={props.autoComplete ?? (showStrength ? "new-password" : "current-password")}
            spellCheck={false}
            disabled={disabled}
            value={value}
            onChange={(event) => {
              if (valueProp === undefined) setInner(event.target.value);
              onChange?.(event);
            }}
            onKeyDown={(event) => {
              checkCaps(event);
              onKeyDown?.(event);
            }}
            onKeyUp={(event) => {
              checkCaps(event);
              onKeyUp?.(event);
            }}
            onBlur={(event) => {
              setCapsLock(false);
              onBlur?.(event);
            }}
            className={cn(
              "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
              // Hide the browser's own reveal button (Edge).
              "[&::-ms-reveal]:hidden",
              className
            )}
            {...props}
            aria-describedby={describedBy}
          />
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            aria-controls={id}
            disabled={disabled}
            onClick={() => setVisible((v) => !v)}
            className="flex h-full shrink-0 cursor-pointer items-center justify-center rounded-r-lg px-3 text-muted-foreground outline-none transition-colors motion-reduce:transition-none hover:text-title focus-visible:text-title focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset disabled:pointer-events-none [&_svg]:size-4"
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>

        {/* Live region stays mounted so screen readers announce the warning. */}
        <div role="status" className="empty:hidden">
          {capsLock && (
            <p id={capsId} className="flex items-center gap-1.5 text-xs text-warning [&_svg]:size-3.5">
              <AlertIcon />
              Caps Lock is on
            </p>
          )}
        </div>

        {showStrength && <PasswordStrength id={strengthId} value={value} rules={rules} />}
      </div>
    );
  }
);

export default PasswordInput;
