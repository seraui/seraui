"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MultiSelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  group?: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  /** Selected values. Use with `onValueChange` to control the field. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Show at most this many chips, then "+N more". */
  maxCount?: number;
  /** Do not allow more than this many selections. */
  maxSelected?: number;
  /** Show a button that clears everything. */
  clearable?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** Adds hidden inputs, so the values are sent with a normal form. */
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

const XIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
const CheckIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const ChevronIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  emptyText = "No options found.",
  maxCount,
  maxSelected,
  clearable = true,
  disabled = false,
  invalid = false,
  name,
  id,
  className,
  ...aria
}: MultiSelectProps) {
  const uid = React.useId();
  const listId = `${uid}-list`;
  // Values may contain spaces or symbols, so encode them for a valid DOM id.
  const optId = (v: string) => `${uid}-opt-${encodeURIComponent(v).replace(/%/g, "_")}`;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);

  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const selected = value ?? inner;
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  const setSelected = (next: string[]) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const byValue = React.useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
  const q = query.trim().toLowerCase();
  const visible = options.filter(
    (o) => !q || o.label.toLowerCase().includes(q) || o.description?.toLowerCase().includes(q)
  );
  const atLimit = maxSelected !== undefined && selected.length >= maxSelected;
  const isBlocked = (o: MultiSelectOption) => o.disabled || (atLimit && !selected.includes(o.value));

  const toggle = (v: string) => {
    const o = byValue.get(v);
    if (!o || isBlocked(o)) return;
    setSelected(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    setQuery("");
    inputRef.current?.focus();
  };

  const remove = (v: string) => setSelected(selected.filter((x) => x !== v));

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  React.useEffect(() => {
    setActive(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const move = (dir: 1 | -1, from = active) => {
    if (!visible.length) return;
    let i = from;
    for (let n = 0; n < visible.length; n++) {
      i = (i + dir + visible.length) % visible.length;
      if (!isBlocked(visible[i])) return setActive(i);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !query && selected.length) {
      remove(selected[selected.length - 1]);
      return;
    }
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(1, -1);
    } else if (e.key === "End") {
      e.preventDefault();
      move(-1, 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (visible[active]) toggle(visible[active].value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const shown = maxCount !== undefined ? selected.slice(0, maxCount) : selected;
  const extra = selected.length - shown.length;
  const activeId = open && visible[active] ? optId(visible[active].value) : undefined;
  let lastGroup: string | undefined;

  return (
    <div ref={rootRef} data-slot="multi-select" className={cn("relative w-full", className)}>
      <div
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        onClick={() => {
          if (disabled) return;
          setOpen(true);
          inputRef.current?.focus();
        }}
        className={cn(
          "flex min-h-9 w-full cursor-text items-center gap-1.5 rounded-md border bg-transparent px-2 py-1 text-sm shadow-xs transition-[color,box-shadow] motion-reduce:transition-none",
          "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50",
          "data-[invalid]:border-destructive data-[invalid]:ring-destructive/20 dark:data-[invalid]:ring-destructive/40",
          "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        )}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {shown.map((v) => {
            const o = byValue.get(v);
            return (
              <span key={v} className="inline-flex items-center gap-1 rounded-md bg-secondary py-0.5 pl-2 pr-1 text-xs font-medium text-secondary-foreground">
                {o?.label ?? v}
                <button
                  type="button"
                  tabIndex={-1}
                  disabled={disabled}
                  aria-label={`Remove ${o?.label ?? v}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(v);
                    inputRef.current?.focus();
                  }}
                  className="rounded-sm p-0.5 text-muted-foreground outline-none transition-colors hover:bg-foreground/10 hover:text-foreground"
                >
                  <XIcon className="size-3" />
                </button>
              </span>
            );
          })}
          {extra > 0 && (
            <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">+{extra} more</span>
          )}
          <input
            ref={inputRef}
            id={id}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-invalid={invalid || undefined}
            aria-label={aria["aria-label"]}
            aria-labelledby={aria["aria-labelledby"]}
            autoComplete="off"
            disabled={disabled}
            value={query}
            placeholder={selected.length ? searchPlaceholder : placeholder}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className="min-w-24 flex-1 bg-transparent py-0.5 outline-none placeholder:text-muted-foreground"
          />
        </div>
        {clearable && selected.length > 0 && !disabled && (
          <button
            type="button"
            aria-label="Clear all"
            onClick={(e) => {
              e.stopPropagation();
              setSelected([]);
              inputRef.current?.focus();
            }}
            className="rounded-sm p-1 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <XIcon className="size-4" />
          </button>
        )}
        <ChevronIcon className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none", open && "rotate-180")} />
      </div>

      {open && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md origin-top animate-in fade-in-0 zoom-in-95 duration-150 ease-out motion-reduce:animate-none">
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            className="max-h-64 overflow-y-auto p-1"
          >
            {visible.map((o, i) => {
              const showGroup = o.group && o.group !== lastGroup;
              lastGroup = o.group;
              const on = selected.includes(o.value);
              const blocked = isBlocked(o);
              return (
                <React.Fragment key={o.value}>
                  {showGroup && (
                    <li role="presentation" className="px-2 pb-1 pt-2 text-xs font-medium text-muted-foreground">
                      {o.group}
                    </li>
                  )}
                  <li
                    id={optId(o.value)}
                    role="option"
                    data-index={i}
                    aria-selected={on}
                    aria-disabled={blocked || undefined}
                    onPointerMove={() => !blocked && setActive(i)}
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => toggle(o.value)}
                    className={cn(
                      "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
                      i === active && "bg-accent text-accent-foreground",
                      blocked && "pointer-events-none opacity-50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-[4px] border",
                        on ? "border-primary bg-primary text-primary-foreground" : "border-input"
                      )}
                    >
                      {on && <CheckIcon className="size-3" />}
                    </span>
                    {o.icon && <span className="shrink-0 text-muted-foreground [&_svg]:size-4">{o.icon}</span>}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{o.label}</span>
                      {o.description && <span className="block truncate text-xs text-muted-foreground">{o.description}</span>}
                    </span>
                  </li>
                </React.Fragment>
              );
            })}
            {visible.length === 0 && (
              <li role="presentation" className="px-2 py-6 text-center text-sm text-muted-foreground">
                {emptyText}
              </li>
            )}
          </ul>
          {maxSelected !== undefined && (
            <div className="border-t px-3 py-1.5 text-xs text-muted-foreground" aria-live="polite">
              {selected.length} of {maxSelected} selected
            </div>
          )}
        </div>
      )}

      {name && selected.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
    </div>
  );
}

export default MultiSelect;
