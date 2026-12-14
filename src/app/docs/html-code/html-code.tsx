"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface HtmlCodeTabsProps {
  /** The HTML to preview and show. `htmlContent` is the older name. */
  code?: string;
  htmlContent?: string;
  /** Label of the preview tab. */
  title?: string;
  /** File name shown on the code tab. */
  fileName?: string;
  /** Height of the panel, in px or any CSS length. */
  height?: number | string;
  /** Load the Tailwind CDN inside the preview so utility classes work. */
  tailwind?: boolean;
  /** Which tab is open first. */
  defaultTab?: "preview" | "code";
  className?: string;
}

type Tab = "preview" | "code";

const TAILWIND_SRC = "https://cdn.tailwindcss.com";

/* ---------- tiny HTML highlighter (one pass, no overlaps) ---------- */

type Token = { text: string; kind: "plain" | "comment" | "tag" | "attr" | "value" | "punct" };

const TAG_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>/g;
const INNER_RE = /(<\/?)([\w:-]+)|(\/?>)|([\w:@.-]+)(=)?("[^"]*"|'[^']*')?|(\s+)/g;

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of src.matchAll(TAG_RE)) {
    const start = m.index ?? 0;
    if (start > last) out.push({ text: src.slice(last, start), kind: "plain" });
    const chunk = m[0];
    if (chunk.startsWith("<!--")) {
      out.push({ text: chunk, kind: "comment" });
    } else {
      for (const t of chunk.matchAll(INNER_RE)) {
        if (t[1] !== undefined) {
          out.push({ text: t[1], kind: "punct" }, { text: t[2], kind: "tag" });
        } else if (t[3] !== undefined) {
          out.push({ text: t[3], kind: "punct" });
        } else if (t[4] !== undefined) {
          out.push({ text: t[4], kind: "attr" });
          if (t[5]) out.push({ text: "=", kind: "punct" });
          if (t[6]) out.push({ text: t[6], kind: "value" });
        } else if (t[7] !== undefined) {
          out.push({ text: t[7], kind: "plain" });
        }
      }
    }
    last = start + chunk.length;
  }
  if (last < src.length) out.push({ text: src.slice(last), kind: "plain" });
  return out;
}

const KIND_CLASS: Record<Token["kind"], string> = {
  plain: "text-zinc-200",
  comment: "text-zinc-500 italic",
  tag: "text-sky-300",
  attr: "text-amber-300",
  value: "text-emerald-300",
  punct: "text-zinc-400",
};

function toLines(tokens: Token[]): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of tokens) {
    const parts = t.text.split("\n");
    parts.forEach((p, i) => {
      if (i > 0) lines.push([]);
      if (p) lines[lines.length - 1].push({ text: p, kind: t.kind });
    });
  }
  return lines;
}

/* ---------- icons ---------- */

const Icon = ({ d, className }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("size-4", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = {
  preview: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  code: "m16 18 6-6-6-6M8 6l-6 6 6 6",
  copy: "M9 9h11v11H9zM5 15V5h10",
  check: "m5 12 5 5L20 7",
  reload: "M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5",
};

/* ---------- component ---------- */

function HtmlCodeTabs({
  code,
  htmlContent,
  title = "Preview",
  fileName = "index.html",
  height = 360,
  tailwind = true,
  defaultTab = "preview",
  className,
}: HtmlCodeTabsProps) {
  const source = (code ?? htmlContent ?? "").trim();
  const id = React.useId();
  const [tab, setTab] = React.useState<Tab>(defaultTab);
  const [dark, setDark] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [reloadKey, setReloadKey] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => () => clearTimeout(copyTimer.current), []);

  // Follow the site's light / dark class so the preview matches.
  React.useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const srcDoc = React.useMemo(
    () => `<!DOCTYPE html>
<html class="${dark ? "dark" : ""}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
${tailwind ? `<script src="${TAILWIND_SRC}"></script>\n<script>tailwind.config = { darkMode: 'class' }</script>` : ""}
<script>
  // A preview should never navigate: block links and form submits.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) e.preventDefault();
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); });
</script>
<style>
  html, body { margin: 0; height: 100%; font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
  body { background: ${dark ? "#09090b" : "#ffffff"}; color: ${dark ? "#fafafa" : "#18181b"}; }
</style>
</head>
<body>
${source}
</body>
</html>`,
    [source, dark, tailwind]
  );

  React.useEffect(() => setLoading(true), [srcDoc, reloadKey]);

  const tokens = React.useMemo(() => toLines(tokenize(source)), [source]);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(source);
      ok = true;
    } catch {
      // Fallback for blocked or insecure contexts.
      const area = document.createElement("textarea");
      area.value = source;
      area.style.cssText = "position:fixed;top:-9999px;opacity:0";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
    }
    if (ok) {
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const order: Tab[] = ["preview", "code"];
    let next: Tab | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") next = tab === "preview" ? "code" : "preview";
    else if (e.key === "Home") next = order[0];
    else if (e.key === "End") next = order[order.length - 1];
    if (!next) return;
    e.preventDefault();
    setTab(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  const tabBtn = (t: Tab, label: string) => (
    <button
      key={t}
      id={`${id}-tab-${t}`}
      type="button"
      role="tab"
      aria-selected={tab === t}
      aria-controls={`${id}-panel-${t}`}
      tabIndex={tab === t ? 0 : -1}
      onClick={() => setTab(t)}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        tab === t
          ? "bg-background text-foreground shadow-xs"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Icon d={ICONS[t]} />
      {label}
    </button>
  );

  const actionBtn =
    "inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";
  const h = typeof height === "number" ? `${height}px` : height;

  return (
    <div
      data-slot="html-code-tabs"
      className={cn("w-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm", className)}
    >
      <div className="flex items-center justify-between gap-2 border-b bg-muted/50 p-2">
        <div role="tablist" aria-label="Preview or code" onKeyDown={onKey} className="flex items-center gap-1">
          {tabBtn("preview", title)}
          {tabBtn("code", fileName)}
        </div>
        <div className="flex items-center gap-1">
          {tab === "preview" ? (
            <button type="button" aria-label="Reload preview" onClick={() => setReloadKey((k) => k + 1)} className={actionBtn}>
              <Icon d={ICONS.reload} />
            </button>
          ) : (
            <button type="button" aria-label={copied ? "Copied" : "Copy code"} onClick={copy} className={actionBtn}>
              <Icon d={copied ? ICONS.check : ICONS.copy} className={copied ? "text-emerald-500" : undefined} />
            </button>
          )}
          <span className="sr-only" role="status">{copied ? "Code copied" : ""}</span>
        </div>
      </div>

      <div style={{ height: h }}>
        <div
          id={`${id}-panel-preview`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-preview`}
          hidden={tab !== "preview"}
          className="relative size-full"
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background text-sm text-muted-foreground">
              <span className="size-4 animate-spin motion-reduce:animate-none rounded-full border-2 border-muted-foreground/30 border-t-primary" aria-hidden="true" />
              Loading preview…
            </div>
          )}
          <iframe
            key={reloadKey}
            srcDoc={srcDoc}
            title={`${title} of ${fileName}`}
            sandbox="allow-scripts"
            onLoad={() => setLoading(false)}
            className="size-full border-0 bg-background"
          />
        </div>

        <div
          id={`${id}-panel-code`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-code`}
          hidden={tab !== "code"}
          tabIndex={0}
          className="size-full overflow-auto bg-zinc-950 p-4 font-mono text-[13px] leading-6 outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
        >
          <pre className="m-0 min-w-max">
            <code>
              {tokens.map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-8 shrink-0 select-none pr-4 text-right text-zinc-600" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    {line.length ? (
                      line.map((t, j) => (
                        <span key={j} className={KIND_CLASS[t.kind]}>{t.text}</span>
                      ))
                    ) : (
                      " "
                    )}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export { HtmlCodeTabs };
export default HtmlCodeTabs;
