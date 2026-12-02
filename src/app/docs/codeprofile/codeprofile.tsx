"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A profile shown as code in an editor window. Pass your own data; the line
// numbers, status bar and the "Copy" text are built from it.

export type ProfileValue = string | number | boolean | null | string[];

export type CodeProfileCardProps = {
  /** The fields to show, in order. Strings, numbers, booleans, null or string arrays. */
  data: Record<string, ProfileValue>;
  /** Name of the constant on the first line. Default "coder". */
  variableName?: string;
  /** File name in the title bar. Default "coder.js". */
  fileName?: string;
  /** Language shown in the status bar. Default "JavaScript". */
  language?: string;
  /** Items per line for array values. Default 4. */
  itemsPerLine?: number;
  /** Show the red / yellow / green window dots. Default true. */
  windowControls?: boolean;
  /** Show line numbers. Default true. */
  lineNumbers?: boolean;
  /** Show the Copy button. Default true. */
  copyable?: boolean;
  /** Show the status bar at the bottom. Default true. */
  statusBar?: boolean;
  className?: string;
};

type Token = { text: string; kind: "keyword" | "variable" | "punct" | "key" | "string" | "number" | "item" };
type Line = { indent: number; tokens: Token[] };

const kindClass: Record<Token["kind"], string> = {
  keyword: "text-pink-600 dark:text-pink-400",
  variable: "text-violet-600 dark:text-violet-400",
  punct: "text-muted-foreground",
  key: "text-title",
  string: "text-emerald-600 dark:text-emerald-400",
  number: "text-orange-600 dark:text-orange-400",
  item: "text-cyan-600 dark:text-cyan-400",
};

const isIdentifier = (key: string) => /^[A-Za-z_$][\w$]*$/.test(key);
const quote = (s: string) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;

/** Turns the data into lines of colored tokens. Line numbers are just the array index + 1. */
export function buildProfileLines(
  data: Record<string, ProfileValue>,
  variableName: string,
  itemsPerLine: number
): Line[] {
  const lines: Line[] = [
    {
      indent: 0,
      tokens: [
        { text: "const ", kind: "keyword" },
        { text: variableName, kind: "variable" },
        { text: " = ", kind: "keyword" },
        { text: "{", kind: "punct" },
      ],
    },
  ];

  for (const [key, value] of Object.entries(data)) {
    const keyToken: Token = { text: isIdentifier(key) ? key : quote(key), kind: "key" };
    const colon: Token = { text: ": ", kind: "punct" };

    if (Array.isArray(value)) {
      lines.push({ indent: 1, tokens: [keyToken, colon, { text: "[", kind: "punct" }] });
      for (let i = 0; i < value.length; i += itemsPerLine) {
        const chunk = value.slice(i, i + itemsPerLine);
        const last = i + itemsPerLine >= value.length;
        const tokens: Token[] = [];
        chunk.forEach((item, j) => {
          tokens.push({ text: quote(item), kind: "item" });
          if (!(last && j === chunk.length - 1)) tokens.push({ text: ", ", kind: "punct" });
        });
        lines.push({ indent: 2, tokens });
      }
      lines.push({ indent: 1, tokens: [{ text: "],", kind: "punct" }] });
    } else if (typeof value === "string") {
      lines.push({
        indent: 1,
        tokens: [keyToken, colon, { text: quote(value), kind: "string" }, { text: ",", kind: "punct" }],
      });
    } else {
      lines.push({
        indent: 1,
        tokens: [keyToken, colon, { text: String(value), kind: "number" }, { text: ",", kind: "punct" }],
      });
    }
  }

  lines.push({ indent: 0, tokens: [{ text: "};", kind: "punct" }] });
  return lines;
}

const lineToText = (line: Line) => "  ".repeat(line.indent) + line.tokens.map((t) => t.text).join("");

export function CodeProfileCard({
  data,
  variableName = "coder",
  fileName = "coder.js",
  language = "JavaScript",
  itemsPerLine = 4,
  windowControls = true,
  lineNumbers = true,
  copyable = true,
  statusBar = true,
  className,
}: CodeProfileCardProps) {
  const lines = React.useMemo(
    () => buildProfileLines(data, variableName, Math.max(1, itemsPerLine)),
    [data, variableName, itemsPerLine]
  );
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const text = lines.map(lineToText).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      /* clipboard can be blocked; the button just does nothing */
    }
  };

  const lastLine = lines[lines.length - 1];
  const lastColumn = lineToText(lastLine).length + 1;

  return (
    <figure
      data-slot="code-profile-card"
      aria-label={`Profile of ${String(data.name ?? variableName)} as code`}
      className={cn(
        "relative w-full max-w-2xl overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg",
        className
      )}
    >
      {/* Soft glow behind the card (outside the scrolling area, so it adds no scrollbars) */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 size-56 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 size-56 rounded-full bg-pink-500/10 blur-3xl" />

      {/* Brand line on top */}
      <div aria-hidden className="h-0.5 w-full bg-linear-to-r from-transparent via-brand-400 to-brand-500" />

      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-3 dark:bg-secondary/60">
        <div className="flex items-center gap-4">
          {windowControls && (
            <div aria-hidden className="flex gap-2">
              <span className="size-3 rounded-full bg-destructive" />
              <span className="size-3 rounded-full bg-warning" />
              <span className="size-3 rounded-full bg-success" />
            </div>
          )}
          <figcaption className="font-mono text-xs text-muted-foreground">{fileName}</figcaption>
        </div>
        {copyable && (
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy code"}
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {copied ? (
              <span className="text-success">Copied</span>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-3.5">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                Copy
              </>
            )}
          </button>
        )}
      </div>

      {/* Code */}
      <div className="relative overflow-x-auto px-4 py-5 sm:px-6">
        <pre className="relative flex font-mono text-xs leading-6 sm:text-sm">
          {lineNumbers && (
            <span aria-hidden className="mr-4 flex shrink-0 select-none flex-col items-end text-muted-foreground/60">
              {lines.map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </span>
          )}
          <code className="flex min-w-0 flex-col">
            {lines.map((line, i) => (
              <span key={i} className="whitespace-pre" style={{ paddingLeft: `${line.indent * 1.5}rem` }}>
                {line.tokens.map((t, j) => (
                  <span key={j} className={kindClass[t.kind]}>
                    {t.text}
                  </span>
                ))}
              </span>
            ))}
          </code>
        </pre>
      </div>

      {statusBar && (
        <div className="flex items-center justify-between border-t px-4 py-2 font-mono text-xs text-muted-foreground sm:px-6">
          <span>UTF-8</span>
          <span>{language}</span>
          <span>
            Ln {lines.length}, Col {lastColumn}
          </span>
        </div>
      )}
    </figure>
  );
}

export default CodeProfileCard;
