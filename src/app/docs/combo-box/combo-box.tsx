"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A searchable select: type to filter, pick with the mouse or keyboard.
// Supports one or many values, groups, descriptions, icons, disabled options,
// a clear button and an empty message. Plain React and Tailwind.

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
const ChevronIcon = () => (
  <svg {...svg}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svg}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const XIcon = () => (
  <svg {...svg}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export type ComboBoxOption = {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  group?: string;
  disabled?: boolean;
};

type OptionInput = string | ComboBoxOption;

const normalize = (o: OptionInput): ComboBoxOption =>
  typeof o === "string" ? { value: o, label: o } : o;

export const comboBoxVariants = cva(
  "relative flex w-full min-w-0 cursor-text flex-wrap items-center gap-1 rounded-lg border border-input bg-background text-title transition-[color,box-shadow,border-color] focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/20 data-[invalid=true]:border-destructive data-[invalid=true]:ring-destructive/20 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 dark:bg-input/30",
  {
    variants: {
      size: {
        sm: "min-h-8 py-0.5 pr-16 pl-2.5 text-sm",
        default: "min-h-10 py-1 pr-16 pl-3 text-sm",
        lg: "min-h-12 py-1.5 pr-18 pl-4 text-base",
      },
    },
    defaultVariants: { size: "default" },
  }
);

type BaseProps = VariantProps<typeof comboBoxVariants> & {
  options: OptionInput[];
  placeholder?: string;
  /** Shown when nothing matches the search. */
  emptyMessage?: React.ReactNode;
  /** Show a clear button when something is selected. Default true. */
  clearable?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  className?: string;
  /** Called with the selected option, or null when cleared (single mode). Kept for older code. */
  onSelect?: (option: string | null) => void;
};

type SingleProps = BaseProps & {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

type MultipleProps = BaseProps & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Most chips to show before "+N more". Default 3. */
  maxChips?: number;
};

export type ComboBoxProps = SingleProps | MultipleProps;

// Bold the part of the label that matches the query.
function Highlight({ text, query }: { text: string; query: string }) {
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="font-semibold text-primary">{text.slice(i, i + query.length)}</span>
      {text.slice(i + query.length)}
    </>
  );
}

export function ComboBox(props: ComboBoxProps) {
  const {
    options: rawOptions,
    placeholder = "Select an option...",
    emptyMessage = "No results found",
    clearable = true,
    disabled = false,
    invalid = false,
    size,
    className,
    onSelect,
  } = props;
  const multiple = props.multiple === true;

  const options = React.useMemo(() => rawOptions.map(normalize), [rawOptions]);
  const byValue = React.useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);

  // Selected values (always an array internally).
  const initial = multiple
    ? ((props as MultipleProps).defaultValue ?? [])
    : (props as SingleProps).defaultValue
      ? [(props as SingleProps).defaultValue as string]
      : [];
  const [uncontrolled, setUncontrolled] = React.useState<string[]>(initial);
  const controlled = props.value !== undefined;
  const selected: string[] = controlled
    ? multiple
      ? ((props as MultipleProps).value ?? [])
      : (props as SingleProps).value
        ? [(props as SingleProps).value as string]
        : []
    : uncontrolled;

  const commit = (next: string[]) => {
    if (!controlled) setUncontrolled(next);
    if (multiple) (props as MultipleProps).onValueChange?.(next);
    else {
      const v = next[0] ?? null;
      (props as SingleProps).onValueChange?.(v);
      onSelect?.(v ? byValue.get(v)?.label ?? v : null);
    }
  };

  const single = !multiple && selected[0] ? byValue.get(selected[0]) : undefined;

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const autoId = React.useId();
  const id = props.id ?? autoId;
  const listId = `${id}-listbox`;

  // In single mode the input shows the chosen label until the user types.
  const inputText = open || multiple ? query : (single?.label ?? "");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? options.filter(
          (o) => o.label.toLowerCase().includes(q) || o.description?.toLowerCase().includes(q)
        )
      : options;
  }, [options, query]);
  const enabled = filtered.filter((o) => !o.disabled);

  // Close on outside click.
  React.useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  React.useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    if (disabled || open) return;
    setOpen(true);
    setQuery("");
    const current = single ? enabled.findIndex((o) => o.value === single.value) : 0;
    setActive(Math.max(0, current));
  };

  function close() {
    setOpen(false);
    setQuery("");
  }

  const choose = (option: ComboBoxOption) => {
    if (option.disabled) return;
    if (multiple) {
      commit(
        selected.includes(option.value)
          ? selected.filter((v) => v !== option.value)
          : [...selected, option.value]
      );
      setQuery("");
      inputRef.current?.focus();
    } else {
      commit([option.value]);
      close();
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        if (!open) return openList();
        const step = event.key === "ArrowDown" ? 1 : -1;
        if (enabled.length) setActive((i) => (i + step + enabled.length) % enabled.length);
        break;
      }
      case "Home":
      case "End":
        if (open && enabled.length) {
          event.preventDefault();
          setActive(event.key === "Home" ? 0 : enabled.length - 1);
        }
        break;
      case "Enter":
        if (open && enabled[active]) {
          event.preventDefault();
          choose(enabled[active]);
        } else if (!open) {
          event.preventDefault();
          openList();
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Backspace":
        if (multiple && !query && selected.length) commit(selected.slice(0, -1));
        break;
      case "Tab":
        close();
        break;
    }
  };

  const groups = React.useMemo(() => {
    const map = new Map<string, ComboBoxOption[]>();
    for (const o of filtered) map.set(o.group ?? "", [...(map.get(o.group ?? "") ?? []), o]);
    return [...map];
  }, [filtered]);

  const maxChips = multiple ? ((props as MultipleProps).maxChips ?? 3) : 0;
  const chips = multiple ? selected.slice(0, maxChips) : [];
  const hidden = multiple ? selected.length - chips.length : 0;
  const hasValue = selected.length > 0;
  const activeOption = open ? enabled[active] : undefined;

  return (
    <div ref={rootRef} data-slot="combo-box" className={cn("relative w-full", className)}>
      <div
        className={comboBoxVariants({ size })}
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        onMouseDown={(event) => {
          if (disabled) return;
          if (event.target !== inputRef.current) event.preventDefault();
          inputRef.current?.focus();
          openList();
        }}
      >
        {single?.icon && !open && (
          <span className="flex shrink-0 text-muted-foreground [&_svg]:size-4">{single.icon}</span>
        )}
        {chips.map((v) => {
          const o = byValue.get(v);
          return (
            <span
              key={v}
              className="inline-flex max-w-40 items-center gap-1 rounded-md bg-secondary py-0.5 pr-0.5 pl-2 text-xs font-medium text-title"
            >
              <span className="truncate">{o?.label ?? v}</span>
              <button
                type="button"
                aria-label={`Remove ${o?.label ?? v}`}
                disabled={disabled}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => commit(selected.filter((x) => x !== v))}
                className="flex size-4 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground [&_svg]:size-3"
              >
                <XIcon />
              </button>
            </span>
          );
        })}
        {hidden > 0 && <span className="text-xs text-muted-foreground">+{hidden} more</span>}
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-label={props["aria-label"]}
          aria-describedby={props["aria-describedby"]}
          aria-invalid={invalid || undefined}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeOption ? `${id}-opt-${options.indexOf(activeOption)}` : undefined}
          autoComplete="off"
          disabled={disabled}
          value={inputText}
          placeholder={
            multiple && hasValue ? "" : open && single ? single.label : placeholder
          }
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            if (!open) setOpen(true);
          }}
          onFocus={openList}
          onKeyDown={onKeyDown}
          className="h-7 min-w-16 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        />
        <span className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-0.5">
          {clearable && hasValue && !disabled && (
            <button
              type="button"
              aria-label="Clear selection"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => {
                commit([]);
                setQuery("");
                inputRef.current?.focus();
              }}
              className="flex size-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground [&_svg]:size-3.5"
            >
              <XIcon />
            </button>
          )}
          <span
            aria-hidden
            className={cn(
              "flex size-6 items-center justify-center text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none [&_svg]:size-4",
              open && "rotate-180"
            )}
          >
            <ChevronIcon />
          </span>
        </span>
      </div>

      <AnimatePresence>
        {open && (
        <motion.ul
          ref={listRef}
          initial={{ opacity: 0, ...(reduceMotion ? {} : { y: -4, scale: 0.98 }) }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeOut" } }}
          style={{ transformOrigin: "top" }}
          id={listId}
          role="listbox"
          aria-multiselectable={multiple || undefined}
          aria-label={props["aria-label"] ?? "Options"}
          className="absolute z-50 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border bg-popover p-1 text-sm text-popover-foreground shadow-lg"
        >
          {filtered.length === 0 && (
            <li role="presentation" className="px-2 py-6 text-center text-sm text-muted-foreground">
              {emptyMessage}
            </li>
          )}
          {groups.map(([group, items]) => (
            <li key={group || "_"} role="presentation">
              {group && (
                <p className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">{group}</p>
              )}
              <ul role="group" aria-label={group || undefined}>
                {items.map((o) => {
                  const index = enabled.indexOf(o);
                  const isSelected = selected.includes(o.value);
                  const isActive = index === active;
                  return (
                    <li
                      key={o.value}
                      id={`${id}-opt-${options.indexOf(o)}`}
                      role="option"
                      data-index={index}
                      aria-selected={isSelected}
                      aria-disabled={o.disabled || undefined}
                      onMouseMove={() => !o.disabled && index !== active && setActive(index)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => choose(o)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-title [&_svg]:size-4 [&_svg]:shrink-0",
                        isActive && "bg-accent",
                        o.disabled && "cursor-not-allowed opacity-50"
                      )}
                    >
                      {o.icon && <span className="flex text-muted-foreground">{o.icon}</span>}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">
                          <Highlight text={o.label} query={query.trim()} />
                        </span>
                        {o.description && (
                          <span className="block truncate text-xs text-muted-foreground">
                            {o.description}
                          </span>
                        )}
                      </span>
                      <span className={cn("text-primary", !isSelected && "invisible")}>
                        <CheckIcon />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ComboBox;
