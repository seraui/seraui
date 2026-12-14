"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// An AI prompt box: auto-growing text area, "/" slash commands, attachments,
// removable tool chips, a model picker, and a send / stop button.
// Plain React and Tailwind, no dependencies.

// ---- icons -------------------------------------------------------------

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
const PlusIcon = () => (
  <svg {...svg}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const ArrowUpIcon = () => (
  <svg {...svg}>
    <path d="m5 12 7-7 7 7M12 19V5" />
  </svg>
);
const StopIcon = () => (
  <svg {...svg} fill="currentColor" stroke="none">
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
);
const XIcon = () => (
  <svg {...svg}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const ChevronIcon = () => (
  <svg {...svg}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const FileIcon = () => (
  <svg {...svg}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svg}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// ---- types -------------------------------------------------------------

export type PromptCommand = {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
};

export type PromptTool = {
  id: string;
  label: string;
  icon?: React.ReactNode;
};

export type PromptSubmit = {
  text: string;
  command?: PromptCommand;
  tools: string[];
  model?: string;
  files: File[];
};

export type PromptInputProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called on Enter or the send button. The text box clears afterwards. */
  onSubmit?: (data: PromptSubmit) => void;
  placeholder?: string;
  /** Shown in a menu when the message starts with "/". */
  commands?: PromptCommand[];
  /** Tools the user can turn on from the + menu; active ones show as chips. */
  tools?: PromptTool[];
  defaultTools?: string[];
  /** Allow attaching files from the + menu. */
  allowAttachments?: boolean;
  /** Models shown in the picker. */
  models?: string[];
  defaultModel?: string;
  /** While true, the send button becomes a stop button. */
  loading?: boolean;
  onStop?: () => void;
  disabled?: boolean;
  /** Max height of the text box in px before it scrolls. Default 200. */
  maxHeight?: number;
  /** Small text under the box, e.g. a disclaimer. */
  footer?: React.ReactNode;
  className?: string;
};

// ---- small popover menu -------------------------------------------------

function useOutsideClose(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, ref]);
}

const menuClass =
  "absolute bottom-full z-20 mb-2 min-w-56 overflow-hidden rounded-lg border bg-popover p-1 text-sm text-popover-foreground shadow-lg transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-95 starting:opacity-0 motion-reduce:starting:scale-100";
const menuItemClass =
  "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-title outline-none hover:bg-accent focus-visible:bg-accent [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";
const iconButtonClass =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4";

// ---- component ---------------------------------------------------------

export function PromptInput({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "Ask anything...",
  commands = [],
  tools = [],
  defaultTools = [],
  allowAttachments = true,
  models = [],
  defaultModel,
  loading = false,
  onStop,
  disabled = false,
  maxHeight = 200,
  footer,
  className,
}: PromptInputProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = valueProp ?? uncontrolled;
  const setValue = (next: string) => {
    if (valueProp === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  const [activeTools, setActiveTools] = React.useState<string[]>(defaultTools);
  const [files, setFiles] = React.useState<File[]>([]);
  const [model, setModel] = React.useState(defaultModel ?? models[0]);
  const [command, setCommand] = React.useState<PromptCommand | undefined>();
  const [plusOpen, setPlusOpen] = React.useState(false);
  const [modelOpen, setModelOpen] = React.useState(false);
  const [activeCommand, setActiveCommand] = React.useState(0);

  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const plusRef = React.useRef<HTMLDivElement>(null);
  const modelRef = React.useRef<HTMLDivElement>(null);
  const id = React.useId();

  useOutsideClose(plusOpen, () => setPlusOpen(false), plusRef);
  useOutsideClose(modelOpen, () => setModelOpen(false), modelRef);

  // Grow the text box with its content, up to maxHeight.
  React.useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [value, maxHeight]);

  // Slash command menu: open while the text is "/" + letters with no space.
  const slash = !command && /^\/\S*$/.test(value) ? value.slice(1).toLowerCase() : null;
  const matches =
    slash === null
      ? []
      : commands.filter(
          (c) => c.label.toLowerCase().includes(slash) || c.id.toLowerCase().includes(slash)
        );
  const commandMenuOpen = matches.length > 0;

  React.useEffect(() => setActiveCommand(0), [slash]);

  const pickCommand = (c: PromptCommand) => {
    setCommand(c);
    setValue("");
    textareaRef.current?.focus();
  };

  const canSend = !disabled && !loading && (value.trim().length > 0 || files.length > 0);

  const submit = () => {
    if (!canSend) return;
    onSubmit?.({ text: value.trim(), command, tools: activeTools, model, files });
    setValue("");
    setFiles([]);
    setCommand(undefined);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (commandMenuOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActiveCommand((i) => (i + step + matches.length) % matches.length);
        return;
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        pickCommand(matches[activeCommand]);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        setValue("");
        return;
      }
    }
    // Backspace on an empty box removes the command chip.
    if (event.key === "Backspace" && !value && command) {
      setCommand(undefined);
      return;
    }
    // Enter sends, Shift+Enter adds a new line (and IME composition is respected).
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  const toolById = (tid: string) => tools.find((t) => t.id === tid);

  return (
    <div className={cn("w-full", className)} data-slot="prompt-input">
      <div
        className={cn(
          "relative rounded-2xl border bg-background shadow-xs transition-[border-color,box-shadow] focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/15 dark:bg-input/30",
          disabled && "opacity-60"
        )}
      >
        {/* Slash command menu */}
        {commandMenuOpen && (
          <ul
            id={`${id}-commands`}
            role="listbox"
            aria-label="Commands"
            className={cn(menuClass, "right-0 left-0 mb-2 origin-bottom")}
          >
            {matches.map((c, i) => (
              <li
                key={c.id}
                id={`${id}-cmd-${c.id}`}
                role="option"
                aria-selected={i === activeCommand}
                onMouseMove={() => setActiveCommand(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pickCommand(c)}
                className={cn(menuItemClass, i === activeCommand && "bg-accent")}
              >
                {c.icon}
                <span className="font-medium">/{c.id}</span>
                {c.description && <span className="truncate text-muted-foreground">{c.description}</span>}
              </li>
            ))}
          </ul>
        )}

        {/* Attachments */}
        {files.length > 0 && (
          <ul aria-label="Attachments" className="flex flex-wrap gap-2 px-4 pt-4">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex max-w-56 items-center gap-2 rounded-lg border bg-muted/60 py-1.5 pr-1 pl-2 text-xs text-title [&_svg]:size-3.5"
              >
                <span className="text-muted-foreground">
                  <FileIcon />
                </span>
                <span className="truncate">{file.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => {
                    setFiles((f) => f.filter((_, j) => j !== i));
                    textareaRef.current?.focus();
                  }}
                  className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  <XIcon />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-start gap-2 px-4 pt-4">
          {command && (
            <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-sm font-medium text-primary">
              /{command.id}
              <button
                type="button"
                aria-label={`Remove /${command.id} command`}
                onClick={() => {
                  setCommand(undefined);
                  textareaRef.current?.focus();
                }}
                className="cursor-pointer rounded opacity-70 hover:opacity-100 [&_svg]:size-3"
              >
                <XIcon />
              </button>
            </span>
          )}
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            disabled={disabled}
            placeholder={command ? command.description ?? "Add details..." : placeholder}
            aria-label="Message"
            role={commands.length ? "combobox" : undefined}
            aria-expanded={commands.length ? commandMenuOpen : undefined}
            aria-autocomplete={commands.length ? "list" : undefined}
            aria-controls={commandMenuOpen ? `${id}-commands` : undefined}
            aria-activedescendant={
              commandMenuOpen ? `${id}-cmd-${matches[activeCommand]?.id}` : undefined
            }
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            className="min-h-12 w-full flex-1 resize-none bg-transparent text-base leading-6 text-title outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-2 px-3 pt-2 pb-3">
          {/* + menu: attach files and turn tools on */}
          {(allowAttachments || tools.length > 0) && (
            <div ref={plusRef} className="relative">
              <button
                type="button"
                aria-label="Add files and tools"
                aria-haspopup="menu"
                aria-expanded={plusOpen}
                disabled={disabled}
                onClick={() => setPlusOpen((o) => !o)}
                className={cn(iconButtonClass, "border")}
              >
                <PlusIcon />
              </button>
              {plusOpen && (
                <div role="menu" className={cn(menuClass, "left-0 origin-bottom-left")}>
                  {allowAttachments && (
                    <button
                      type="button"
                      role="menuitem"
                      className={menuItemClass}
                      onClick={() => {
                        setPlusOpen(false);
                        fileRef.current?.click();
                      }}
                    >
                      <FileIcon />
                      Attach files
                    </button>
                  )}
                  {tools.map((tool) => {
                    const on = activeTools.includes(tool.id);
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={on}
                        className={menuItemClass}
                        onClick={() => {
                          setActiveTools((t) => (on ? t.filter((x) => x !== tool.id) : [...t, tool.id]));
                          setPlusOpen(false);
                          textareaRef.current?.focus();
                        }}
                      >
                        {tool.icon}
                        <span className="flex-1">{tool.label}</span>
                        {on && (
                          <span className="text-primary [&_svg]:!text-primary">
                            <CheckIcon />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                multiple
                hidden
                onChange={(event) => {
                  const picked = Array.from(event.target.files ?? []);
                  setFiles((f) => [...f, ...picked]);
                  event.target.value = "";
                  textareaRef.current?.focus();
                }}
              />
            </div>
          )}

          {/* Active tool chips */}
          {activeTools.map((tid) => {
            const tool = toolById(tid);
            if (!tool) return null;
            return (
              <span
                key={tid}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary/10 pr-1.5 pl-3 text-sm font-medium text-primary [&_svg]:size-4"
              >
                {tool.icon}
                <span className="hidden sm:inline">{tool.label}</span>
                <button
                  type="button"
                  aria-label={`Turn off ${tool.label}`}
                  onClick={() => {
                    setActiveTools((t) => t.filter((x) => x !== tid));
                    textareaRef.current?.focus();
                  }}
                  className="flex size-6 cursor-pointer items-center justify-center rounded-md hover:bg-primary/15 [&_svg]:size-3.5"
                >
                  <XIcon />
                </button>
              </span>
            );
          })}

          <div className="ml-auto flex items-center gap-1.5">
            {/* Model picker */}
            {models.length > 0 && (
              <div ref={modelRef} className="relative">
                <button
                  type="button"
                  aria-label={`Model: ${model}`}
                  aria-haspopup="menu"
                  aria-expanded={modelOpen}
                  disabled={disabled}
                  onClick={() => setModelOpen((o) => !o)}
                  className="flex h-9 cursor-pointer items-center gap-1 rounded-lg px-3 text-sm font-medium text-title outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-3.5 [&_svg]:text-muted-foreground"
                >
                  {model}
                  <ChevronIcon />
                </button>
                {modelOpen && (
                  <ul role="menu" aria-label="Model" className={cn(menuClass, "right-0 origin-bottom-right")}>
                    {models.map((m) => (
                      <li key={m} role="none">
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={m === model}
                          className={menuItemClass}
                          onClick={() => {
                            setModel(m);
                            setModelOpen(false);
                            textareaRef.current?.focus();
                          }}
                        >
                          <span className="flex-1">{m}</span>
                          {m === model && (
                            <span className="[&_svg]:!text-primary">
                              <CheckIcon />
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Send / stop */}
            {loading ? (
              <button
                type="button"
                aria-label="Stop generating"
                onClick={onStop}
                className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-title text-background outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-3.5"
              >
                <StopIcon />
              </button>
            ) : (
              <button
                type="button"
                aria-label="Send message"
                disabled={!canSend}
                onClick={submit}
                className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-linear-to-b from-brand-400 to-brand-500 text-white outline-none transition-[opacity,transform] duration-150 ease-out hover:brightness-105 active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:from-muted disabled:to-muted disabled:text-muted-foreground [&_svg]:size-[18px]"
              >
                <ArrowUpIcon />
              </button>
            )}
          </div>
        </div>
      </div>
      {footer && <p className="mt-2 text-center text-xs text-muted-foreground">{footer}</p>}
    </div>
  );
}

export default PromptInput;
