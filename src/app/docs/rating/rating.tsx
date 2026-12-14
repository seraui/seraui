"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A star rating built on native radio inputs: arrow keys change the value,
// hover previews it, and a read-only mode renders a plain image.

export type RatingProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Number of stars. Default 5. */
  max?: number;
  size?: "sm" | "default" | "lg";
  /** Show the value without letting the user change it. */
  readOnly?: boolean;
  disabled?: boolean;
  /** Input name for form submission. */
  name?: string;
  /** Accessible label. Default "Rating". */
  label?: string;
};

const starSize = { sm: "size-5", default: "size-7", lg: "size-9" };

const starPath =
  "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

function Star({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={cn(
        "transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
        filled ? "fill-amber-400 stroke-amber-500" : "fill-transparent stroke-muted-foreground/60",
        className,
      )}
    >
      <path d={starPath} />
    </svg>
  );
}

function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "default",
  readOnly,
  disabled,
  name,
  label = "Rating",
  className,
  ...props
}: RatingProps) {
  const autoName = React.useId();
  const [internal, setInternal] = React.useState(defaultValue);
  const [hover, setHover] = React.useState(0);
  const current = value ?? internal;
  const shown = hover || current;
  const stars = Array.from({ length: max }, (_, i) => i + 1);

  if (readOnly) {
    return (
      <div
        role="img"
        aria-label={`${label}: ${current} out of ${max}`}
        data-slot="rating"
        className={cn("inline-flex gap-1", className)}
        {...props}
      >
        {stars.map((n) => (
          <Star key={n} filled={n <= current} className={starSize[size]} />
        ))}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="rating"
      onMouseLeave={() => setHover(0)}
      className={cn("inline-flex gap-1", className)}
      {...props}
    >
      {stars.map((n) => (
        <label
          key={n}
          onMouseEnter={() => !disabled && setHover(n)}
          className={cn(
            "has-[:focus-visible]:ring-ring/50 rounded-md motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] has-[:focus-visible]:ring-[3px] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
            !disabled &&
              "cursor-pointer motion-safe:active:scale-95 motion-safe:[@media(hover:hover)]:[&:hover:not(:active)]:scale-110",
          )}
        >
          <input
            type="radio"
            className="sr-only"
            name={name ?? autoName}
            value={n}
            aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
            checked={current === n}
            disabled={disabled}
            onChange={() => {
              if (value === undefined) setInternal(n);
              onValueChange?.(n);
            }}
          />
          <Star filled={n <= shown} className={starSize[size]} />
        </label>
      ))}
    </div>
  );
}

export { Rating };
export default Rating;
