"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A search box: icon, clear button, optional keyboard shortcut to focus it,
// loading state, and an `onSearch` callback that can be debounced.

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

export const searchInputVariants = cva(
  "group/search relative flex w-full min-w-0 items-center rounded-lg border border-input bg-background text-title transition-[color,box-shadow,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/20 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-destructive/20 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 dark:bg-input/30",
  {
    variants: {
      size: {
        sm: "h-8 gap-1.5 px-2.5 text-sm [&_[data-slot=search-icon]]:size-3.5",
        default: "h-10 gap-2 px-3 text-sm [&_[data-slot=search-icon]]:size-4",
        lg: "h-12 gap-2.5 px-4 text-base [&_[data-slot=search-icon]]:size-5",
      },
    },
    defaultVariants: { size: "default" },
  }
);

export type SearchInputProps = Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "onChange"> &
  VariantProps<typeof searchInputVariants> & {
    value?: string;
    defaultValue?: string;
    /** Called on every change with the new text. */
    onValueChange?: (value: string) => void;
    /** Called with the text after typing stops for `debounce` ms, and on Enter. */
    onSearch?: (value: string) => void;
    /** Delay in ms before `onSearch` runs while typing. Default 300. */
    debounce?: number;
    /** Letter that focuses the field with Cmd (Mac) or Ctrl, e.g. "k". */
    shortcut?: string;
    /** Shows a spinner in place of the search icon. */
    loading?: boolean;
    /** Show the clear button when there is text. Default true. */
    clearable?: boolean;
    /** Class for the outer wrapper (the input itself takes `className`). */
    wrapperClassName?: string;
    /** Extra content at the end, e.g. a filter button. */
    endContent?: React.ReactNode;
  };

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      size,
      value: valueProp,
      defaultValue = "",
      onValueChange,
      onSearch,
      debounce = 300,
      shortcut,
      loading = false,
      clearable = true,
      className,
      wrapperClassName,
      endContent,
      placeholder = "Search...",
      onKeyDown,
      disabled,
      ...props
    },
    forwardedRef
  ) {
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(forwardedRef, () => innerRef.current as HTMLInputElement);

    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const value = valueProp ?? uncontrolled;
    const [isMac, setIsMac] = React.useState(false);

    const setValue = (next: string) => {
      if (valueProp === undefined) setUncontrolled(next);
      onValueChange?.(next);
    };

    const onSearchRef = React.useRef(onSearch);
    onSearchRef.current = onSearch;

    // Debounced onSearch while typing.
    const prevValueRef = React.useRef(value);
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const skipDebounceRef = React.useRef(false);

    const clearDebounce = React.useCallback(() => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    React.useEffect(() => {
      if (prevValueRef.current === value) return;
      prevValueRef.current = value;
      if (skipDebounceRef.current) {
        skipDebounceRef.current = false;
        return;
      }
      if (!onSearchRef.current) return;
      clearDebounce();
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        onSearchRef.current?.(value);
      }, debounce);
      return clearDebounce;
    }, [value, debounce, clearDebounce]);

    // Keyboard shortcut to focus the field.
    React.useEffect(() => {
      setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
      if (!shortcut || disabled) return;
      const onKey = (event: KeyboardEvent) => {
        if (event.defaultPrevented || event.altKey) return;
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === shortcut.toLowerCase()) {
          event.preventDefault();
          innerRef.current?.focus();
          innerRef.current?.select();
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [shortcut, disabled]);

    const showClear = clearable && value.length > 0 && !disabled;

    return (
      <div
        data-slot="search-input"
        className={cn(searchInputVariants({ size }), wrapperClassName)}
        onMouseDown={(event) => {
          // Clicking the padding or icon focuses the field.
          if (event.target !== innerRef.current) {
            event.preventDefault();
            innerRef.current?.focus();
          }
        }}
      >
        {loading ? (
          <svg {...svg} data-slot="search-icon" className="shrink-0 animate-spin text-muted-foreground motion-reduce:animate-none">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        ) : (
          <svg {...svg} data-slot="search-icon" className="shrink-0 text-muted-foreground">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        )}
        <input
          ref={innerRef}
          type="search"
          role={props.role ?? "searchbox"}
          aria-busy={loading || undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={(event) => {
            skipDebounceRef.current = false;
            setValue(event.target.value);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === "Enter") {
              clearDebounce();
              onSearchRef.current?.(value);
            }
            if (event.key === "Escape" && value) {
              event.preventDefault();
              setValue("");
            }
          }}
          className={cn(
            "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
            // Hide the browser's own clear button; we draw one.
            "[&::-webkit-search-cancel-button]:appearance-none",
            className
          )}
          {...props}
        />
        {showClear && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              clearDebounce();
              skipDebounceRef.current = true;
              setValue("");
              onSearchRef.current?.("");
              innerRef.current?.focus();
            }}
            className="-mr-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 motion-reduce:transition-colors motion-reduce:active:scale-100 [@media(hover:hover)]:hover:bg-accent [@media(hover:hover)]:hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <svg {...svg} className="size-3.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
        {shortcut && !showClear && (
          <kbd
            aria-hidden
            className="pointer-events-none hidden shrink-0 items-center gap-0.5 rounded border bg-muted px-1.5 font-sans text-[11px] font-medium text-muted-foreground sm:inline-flex"
          >
            {isMac ? "⌘" : "Ctrl"}
            <span>{shortcut.toUpperCase()}</span>
          </kbd>
        )}
        {endContent}
      </div>
    );
  }
);

export default SearchInput;
