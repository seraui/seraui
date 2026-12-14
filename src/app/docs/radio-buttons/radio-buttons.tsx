"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// Accessible radio group built on native radio inputs, so arrow keys, form
// submission and screen readers work out of the box. Four looks: a classic
// radio, a bordered card, an icon tile and a segmented control.

export type RadioVariant = "default" | "card" | "tile" | "segmented";
export type RadioSize = "sm" | "default" | "lg";

type RadioContext = {
  name: string;
  value: string | undefined;
  onSelect: (value: string) => void;
  variant: RadioVariant;
  size: RadioSize;
  disabled?: boolean;
  required?: boolean;
};

const Context = React.createContext<RadioContext | null>(null);

function useRadioContext() {
  const ctx = React.useContext(Context);
  if (!ctx) throw new Error("RadioGroupItem must be used inside <RadioGroup>.");
  return ctx;
}

export type RadioGroupProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value when the selection changes. */
  onValueChange?: (value: string) => void;
  /** Input name for form submission. Generated when omitted. */
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /** Layout direction. Default "vertical", or "horizontal" for tile and segmented. */
  orientation?: "vertical" | "horizontal";
  /** Visual style of the items. Default "default". */
  variant?: RadioVariant;
  size?: RadioSize;
};

function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  required,
  orientation,
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: RadioGroupProps) {
  const autoName = React.useId();
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  const onSelect = React.useCallback(
    (next: string) => {
      setInternal(next);
      onValueChange?.(next);
    },
    [onValueChange],
  );

  const ctx = React.useMemo(
    () => ({ name: name ?? autoName, value: current, onSelect, variant, size, disabled, required }),
    [name, autoName, current, onSelect, variant, size, disabled, required],
  );

  const resolvedOrientation = orientation ?? (variant === "segmented" || variant === "tile" ? "horizontal" : "vertical");
  const horizontal = resolvedOrientation === "horizontal";

  return (
    <Context.Provider value={ctx}>
      <div
        data-slot="radio-group"
        role="radiogroup"
        aria-orientation={resolvedOrientation}
        aria-required={required || undefined}
        aria-disabled={disabled || undefined}
        className={cn(
          variant === "segmented"
            ? "bg-muted inline-flex w-fit gap-1 rounded-lg p-1"
            : horizontal
              ? "flex flex-wrap gap-3"
              : "grid gap-3",
          variant === "segmented" && !horizontal && "flex-col",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </Context.Provider>
  );
}

export type RadioGroupItemProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "name" | "checked" | "onChange" | "size"
> & {
  /** Unique value of this option. */
  value: string;
  /** Main text. Also the accessible name. */
  label?: React.ReactNode;
  /** Helper text under the label (default and card looks). */
  description?: React.ReactNode;
  /** Icon shown by the card, tile and segmented looks. */
  icon?: React.ReactNode;
  /** Extra classes for the outer label. */
  labelClassName?: string;
};

// The inset keeps the inner dot on whole pixels, so it sits exactly centered.
const indicatorSize: Record<RadioSize, string> = {
  sm: "size-3.5 after:inset-[3px]",
  default: "size-4 after:inset-[3px]",
  lg: "size-5 after:inset-1",
};

const segmentSize: Record<RadioSize, string> = {
  sm: "px-2.5 py-1 text-xs",
  default: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-base",
};

// Strong ease-out, with motion removed for reduced-motion users (color changes stay).
const ease = "ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";

const focusRing = "peer-focus-visible:ring-ring/50 peer-focus-visible:ring-[3px]";

function Dot({ size, className }: { size: RadioSize; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "border-input bg-background relative shrink-0 rounded-full border transition-colors",
        ease,
        "after:bg-primary after:absolute after:scale-50 after:rounded-full after:opacity-0 after:transition-[transform,opacity] after:duration-200",
        "after:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:after:transition-none",
        "peer-checked:border-primary peer-checked:after:scale-100 peer-checked:after:opacity-100",
        focusRing,
        indicatorSize[size],
        className,
      )}
    />
  );
}

function RadioGroupItem({
  value,
  label,
  description,
  icon,
  labelClassName,
  className,
  disabled,
  children,
  ...props
}: RadioGroupItemProps) {
  const ctx = useRadioContext();
  const isDisabled = disabled ?? ctx.disabled;

  const input = (
    <input
      type="radio"
      data-slot="radio-group-item"
      name={ctx.name}
      value={value}
      checked={ctx.value === value}
      disabled={isDisabled}
      required={ctx.required}
      onChange={() => ctx.onSelect(value)}
      className={cn("peer sr-only", className)}
      {...props}
    />
  );

  const disabledClass = "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50";

  if (ctx.variant === "segmented") {
    return (
      <label className={cn("flex-1 cursor-pointer select-none", disabledClass, labelClassName)}>
        {input}
        <span
          className={cn(
            "text-muted-foreground flex items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-200 [&_svg]:size-4",
            ease,
            "peer-checked:bg-background peer-checked:text-foreground peer-checked:shadow-sm hover:text-foreground",
            focusRing,
            segmentSize[ctx.size],
          )}
        >
          {icon}
          {label}
        </span>
      </label>
    );
  }

  if (ctx.variant === "tile") {
    return (
      <label className={cn("relative block w-28 cursor-pointer select-none", disabledClass, labelClassName)}>
        {input}
        <span
          className={cn(
            "bg-card text-card-foreground border-border hover:border-primary/50 flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-[border-color,background-color,transform,translate,scale,rotate] duration-200",
            "peer-checked:border-primary peer-checked:bg-primary/5 active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
            ease,
            focusRing,
          )}
        >
          {icon && (
            <span className="text-muted-foreground [&_svg]:size-7 transition-colors [label:has(:checked)_&]:text-primary">
              {icon}
            </span>
          )}
          <span className="text-sm font-medium">{label}</span>
        </span>
        <span
          aria-hidden
          className="bg-primary text-primary-foreground absolute -top-2 -right-2 flex size-5 scale-50 items-center justify-center rounded-full opacity-0 shadow transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [label:has(:checked)_&]:scale-100 [label:has(:checked)_&]:opacity-100"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="size-3">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      </label>
    );
  }

  if (ctx.variant === "card") {
    return (
      <label
        className={cn(
          "bg-card text-card-foreground border-border hover:bg-accent/40 flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-[border-color,background-color] duration-200 select-none",
          ease,
          "has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:ring-[3px]",
          disabledClass,
          labelClassName,
        )}
      >
        {input}
        {icon && (
          <span className="text-muted-foreground mt-0.5 shrink-0 transition-colors [&_svg]:size-5 [label:has(:checked)_&]:text-primary">
            {icon}
          </span>
        )}
        <span className="grid min-w-0 flex-1 gap-0.5">
          <span className="text-sm leading-5 font-medium">{label}</span>
          {description && <span className="text-muted-foreground text-sm">{description}</span>}
          {children}
        </span>
        <Dot size={ctx.size} className="mt-0.5" />
      </label>
    );
  }

  return (
    <label className={cn("flex cursor-pointer items-start gap-3 select-none", disabledClass, labelClassName)}>
      {input}
      <Dot size={ctx.size} className="mt-0.5" />
      <span className="grid gap-0.5">
        <span className={cn("leading-5 font-medium", ctx.size === "lg" ? "text-base" : "text-sm")}>{label}</span>
        {description && <span className="text-muted-foreground text-sm">{description}</span>}
        {children}
      </span>
    </label>
  );
}

export { RadioGroup, RadioGroupItem };
export default RadioGroup;
