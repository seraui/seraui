"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const retroFormAccents = {
  green: "#00ff84",
  pink: "#ff7ac6",
  yellow: "#ffe14d",
  blue: "#5cc8ff",
  purple: "#b794ff",
  orange: "#ff9f43",
} as const;

export type FieldType = "text" | "email" | "password" | "tel" | "date" | "number" | "select" | "textarea";

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  /** Small text under the field. Replaced by the error when there is one. */
  hint?: string;
  /** Options of a `select`. */
  options?: FieldOption[];
  /** A small icon shown in a box before the field. */
  icon?: React.ReactNode;
  /** A title shown above this field and the ones after it, until the next section. */
  section?: string;
  minLength?: number;
  pattern?: RegExp;
  /** Message when `pattern` does not match. */
  patternMessage?: string;
  /** The name of another field that must have the same value, such as a password. */
  matches?: string;
  autoComplete?: string;
}

export type FormValues = Record<string, string>;

export interface RetroFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "title" | "children"> {
  fields: FieldConfig[];
  /** Called with the values when every field is valid. May return a promise, during which the button shows it is busy. */
  onSubmit: (values: FormValues) => void | Promise<void>;
  title?: React.ReactNode;
  description?: React.ReactNode;
  submitLabel?: string;
  /** A message shown after a successful submit. */
  successMessage?: string;
  defaultValues?: FormValues;
  /** A preset name, or any CSS colour, for the frame and the focus effect. */
  accent?: keyof typeof retroFormAccents | (string & {});
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: FieldConfig, value = "", values: FormValues): string {
  const v = value.trim();
  if (f.required && !v) return `${f.label} is required.`;
  if (!v) return "";
  if (f.type === "email" && !EMAIL.test(v)) return "Enter a valid email address.";
  if (f.minLength && value.length < f.minLength) return `${f.label} needs at least ${f.minLength} characters.`;
  if (f.pattern && !f.pattern.test(value)) return f.patternMessage ?? `${f.label} is not in the right format.`;
  if (f.matches && value !== (values[f.matches] ?? "")) return `${f.label} does not match.`;
  return "";
}

const EyeIcon = ({ off }: { off?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M3 3l18 18" />}
  </svg>
);

const control =
  "w-full min-w-0 border-2 border-(--retro) bg-white px-3 font-mono text-sm text-black outline-none placeholder:text-neutral-500 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

export function RetroForm({
  fields,
  onSubmit,
  title,
  description,
  submitLabel = "Submit",
  successMessage,
  defaultValues,
  accent = "green",
  className,
  style,
  ...props
}: RetroFormProps) {
  const uid = React.useId();
  const [values, setValues] = React.useState<FormValues>(() =>
    Object.fromEntries(fields.map((f) => [f.name, defaultValues?.[f.name] ?? ""]))
  );
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const [shown, setShown] = React.useState<Record<string, boolean>>({});
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [summary, setSummary] = React.useState("");
  const formRef = React.useRef<HTMLFormElement>(null);

  const color = accent in retroFormAccents ? retroFormAccents[accent as keyof typeof retroFormAccents] : accent;

  const change = (f: FieldConfig, value: string) => {
    const next = { ...values, [f.name]: value };
    setValues(next);
    setDone(false);
    if (touched[f.name]) setErrors((e) => ({ ...e, [f.name]: validate(f, value, next) }));
    // a changed password also changes whether its confirmation matches
    fields.filter((o) => o.matches === f.name && touched[o.name]).forEach((o) =>
      setErrors((e) => ({ ...e, [o.name]: validate(o, next[o.name], next) }))
    );
  };

  const blur = (f: FieldConfig) => {
    setTouched((t) => ({ ...t, [f.name]: true }));
    setErrors((e) => ({ ...e, [f.name]: validate(f, values[f.name] ?? "", values) }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const next: Record<string, string> = {};
    fields.forEach((f) => (next[f.name] = validate(f, values[f.name] ?? "", values)));
    setErrors(next);
    setTouched(Object.fromEntries(fields.map((f) => [f.name, true])));
    const bad = fields.filter((f) => next[f.name]);
    if (bad.length) {
      setSummary(`Please fix ${bad.length} ${bad.length === 1 ? "field" : "fields"} and try again.`);
      const firstInvalid = formRef.current?.elements.namedItem(bad[0].name);
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }
    setSummary("");
    setBusy(true);
    try {
      await onSubmit(values);
      setDone(true);
    } catch (err) {
      setSummary(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  let lastSection: string | undefined;

  return (
    <div
      data-slot="retro-form"
      className={cn(
        "w-full border-2 border-(--retro) bg-(--accent) p-2 shadow-[6px_6px_0_0_var(--retro)] [--retro:#000] dark:[--retro:#fff]",
        className
      )}
      style={{ "--accent": color, ...style } as React.CSSProperties}
    >
      <form
        ref={formRef}
        noValidate
        onSubmit={submit}
        aria-busy={busy || undefined}
        className="border-2 border-(--retro) bg-white p-5 text-black dark:bg-neutral-900 dark:text-white sm:p-6"
        {...props}
      >
        {(title || description) && (
          <div className="mb-5 space-y-1">
            {title && <div role="heading" aria-level={2} className="font-mono text-2xl font-bold uppercase tracking-tight">{title}</div>}
            {description && <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">{description}</p>}
          </div>
        )}

        <div className="space-y-4">
          {fields.map((f) => {
            const id = `${uid}-${f.name}`;
            const err = errors[f.name];
            const hintId = `${id}-msg`;
            const showSection = f.section && f.section !== lastSection;
            lastSection = f.section ?? lastSection;
            const type = f.type ?? "text";
            const isPass = type === "password";
            const common = {
              id,
              name: f.name,
              value: values[f.name] ?? "",
              required: f.required,
              "aria-invalid": err ? true : undefined,
              "aria-describedby": err || f.hint ? hintId : undefined,
              disabled: busy,
              onBlur: () => blur(f),
              className: cn(control, err && "border-destructive"),
            };
            const field =
              type === "select" ? (
                <select {...common} onChange={(e) => change(f, e.target.value)} className={cn(common.className, "h-11 appearance-none pr-9")}>
                  <option value="">{f.placeholder ?? "Select..."}</option>
                  {f.options?.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : type === "textarea" ? (
                <textarea {...common} rows={4} placeholder={f.placeholder} onChange={(e) => change(f, e.target.value)} className={cn(common.className, "py-2.5")} />
              ) : (
                <input
                  {...common}
                  type={isPass && shown[f.name] ? "text" : type}
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  onChange={(e) => change(f, e.target.value)}
                  className={cn(common.className, "h-11", isPass && "pr-11")}
                />
              );

            return (
              <React.Fragment key={f.name}>
                {showSection && (
                  <div role="presentation" className="border-b-2 border-(--retro) pb-1 pt-2 font-mono text-xs font-bold uppercase tracking-widest">
                    {f.section}
                  </div>
                )}
                <div className="space-y-1.5">
                  <label htmlFor={id} className="block font-mono text-xs font-bold uppercase tracking-wider">
                    {f.label}
                    {f.required && <span aria-hidden="true"> *</span>}
                  </label>
                  <div className="group/field relative flex items-stretch transition-[box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:shadow-[3px_3px_0_0_var(--accent)] motion-reduce:transition-none">
                    {f.icon && (
                      <span aria-hidden="true" className="flex w-11 shrink-0 items-center justify-center border-2 border-r-0 border-(--retro) bg-(--accent) text-black [&_svg]:size-4">
                        {f.icon}
                      </span>
                    )}
                    <div className="relative min-w-0 flex-1">
                      {field}
                      {isPass && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setShown((s) => ({ ...s, [f.name]: !s[f.name] }))}
                          aria-label={shown[f.name] ? "Hide password" : "Show password"}
                          aria-pressed={!!shown[f.name]}
                          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-neutral-600 outline-none transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-black motion-safe:active:scale-95 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/70 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none dark:text-neutral-400 [@media(hover:hover)_and_(pointer:fine)]:dark:hover:text-white"
                        >
                          <EyeIcon off={shown[f.name]} />
                        </button>
                      )}
                      {type === "select" && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      )}
                    </div>
                  </div>
                  {(err || f.hint) && (
                    <p id={hintId} role={err ? "alert" : undefined} className={cn("font-mono text-xs", err ? "font-bold text-destructive" : "text-neutral-600 dark:text-neutral-400")}>
                      {err || f.hint}
                    </p>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-6 space-y-3">
          <p role="alert" className={cn("font-mono text-sm font-bold text-destructive", !summary && "hidden")}>{summary}</p>
          <button
            type="submit"
            disabled={busy}
            className="relative inline-flex h-12 w-full items-center justify-center border-2 border-(--retro) bg-(--accent) px-6 font-mono text-base font-bold uppercase text-black shadow-[4px_4px_0_0_var(--retro)] outline-none transition-[translate,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] after:absolute after:-inset-1 after:content-[''] [@media(hover:hover)_and_(pointer:fine)]:motion-safe:hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:motion-safe:hover:translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[2px_2px_0_0_var(--retro)] motion-safe:active:translate-x-1 motion-safe:active:translate-y-1 active:shadow-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none"
          >
            {busy ? "Sending..." : submitLabel}
          </button>
          <p role="status" className="min-h-5 font-mono text-sm font-bold">
            {done && successMessage ? `✓ ${successMessage}` : ""}
          </p>
        </div>
      </form>
    </div>
  );
}

export default RetroForm;
