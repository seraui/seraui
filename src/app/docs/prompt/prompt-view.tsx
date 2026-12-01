"use client";

import * as React from "react";
import { PromptInput, type PromptCommand, type PromptSubmit, type PromptTool } from "./prompt";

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
const GlobeIcon = () => (
  <svg {...svg}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20" /></svg>
);
const BrainIcon = () => (
  <svg {...svg}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" /></svg>
);
const CodeIcon = () => (<svg {...svg}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg>);
const PenIcon = () => (<svg {...svg}><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>);
const ListIcon = () => (<svg {...svg}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>);
const SparkIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4 text-primary"><path fill="currentColor" d="M12 2c.7 5.2 2.8 7.3 8 8-5.2.7-7.3 2.8-8 8-.7-5.2-2.8-7.3-8-8 5.2-.7 7.3-2.8 8-8Z" /></svg>
);
const CopyIcon = () => (<svg {...svg}><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>);
const ThumbUpIcon = () => (<svg {...svg}><path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>);
const ThumbDownIcon = () => (<svg {...svg}><path d="M17 14V2M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" /></svg>);
const RefreshIcon = () => (<svg {...svg}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5" /></svg>);

const tools: PromptTool[] = [
  { id: "web", label: "Web search", icon: <GlobeIcon /> },
  { id: "reason", label: "Deep thinking", icon: <BrainIcon /> },
];
const commands: PromptCommand[] = [
  { id: "code", label: "Code", description: "Write or fix code", icon: <CodeIcon /> },
  { id: "write", label: "Write", description: "Draft an email or post", icon: <PenIcon /> },
  { id: "summarize", label: "Summarize", description: "Shorten long text", icon: <ListIcon /> },
];
const models = ["Sera Pro", "Sera Fast", "Sera Mini"];
const suggestions = ["Generate a REST API", "Debug Python code", "Explain React hooks"];

type Message = { id: number; role: "user" | "assistant"; text: string; model?: string; note?: string; rating?: "up" | "down" };

const fakeReply = (data: PromptSubmit) => {
  const what = data.command ? `/${data.command.id} ` : "";
  const extras = [
    data.tools.includes("web") && "I searched the web first",
    data.tools.includes("reason") && "thought it through step by step",
    data.files.length > 0 && `read ${data.files.length} attached file${data.files.length > 1 ? "s" : ""}`,
  ].filter(Boolean);
  return `Here is a short answer to ${what}"${data.text || "your files"}". ${extras.length ? `(${extras.join(", ")}.) ` : ""}This demo streams a fixed reply so you can try Stop, Copy, Like and Regenerate.`;
};

const actionClass =
  "flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-pressed:text-primary [&_svg]:size-3.5";

export default function PromptView() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [copied, setCopied] = React.useState<number | null>(null);
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const lastSubmit = React.useRef<PromptSubmit | null>(null);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  // Keep the newest message in view inside the chat panel.
  React.useEffect(() => {
    const el = endRef.current?.parentElement;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const stream = (data: PromptSubmit, model: string) => {
    const full = fakeReply(data);
    const id = Date.now() + 1;
    setMessages((m) => [...m, { id, role: "assistant", text: "", model }]);
    setLoading(true);
    let i = 0;
    timer.current = setInterval(() => {
      i += 3;
      setMessages((m) => m.map((msg) => (msg.id === id ? { ...msg, text: full.slice(0, i) } : msg)));
      if (i >= full.length) stop();
    }, 30);
  };

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setLoading(false);
  };

  const send = (data: PromptSubmit) => {
    lastSubmit.current = data;
    const shown = [data.command && `/${data.command.id}`, data.text].filter(Boolean).join(" ");
    const note = [
      ...data.tools.map((t) => tools.find((x) => x.id === t)?.label),
      ...data.files.map((f) => f.name),
    ].filter(Boolean).join(" · ");
    setMessages((m) => [...m, { id: Date.now(), role: "user", text: shown || "(attachments)", note }]);
    stream(data, data.model ?? models[0]);
  };

  const regenerate = (id: number) => {
    if (!lastSubmit.current || loading) return;
    setMessages((m) => m.filter((msg) => msg.id !== id));
    stream(lastSubmit.current, lastSubmit.current.model ?? models[0]);
  };

  const copy = async (msg: Message) => {
    try {
      await navigator.clipboard.writeText(msg.text);
    } catch {
      /* clipboard may be blocked; still show feedback in the demo */
    }
    setCopied(msg.id);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="flex h-[560px] w-full max-w-2xl flex-col rounded-xl border bg-background">
      <div className="flex-1 overflow-y-auto px-4 py-6" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 [&_svg]:size-6">
              <SparkIcon />
            </div>
            <div>
              <p className="text-2xl font-semibold text-title">How can I help you today?</p>
              <p className="mt-1 text-sm text-muted-foreground">Type a message, or start with / for commands.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send({ text: s, tools: [], files: [], model: models[0] })}
                  className="cursor-pointer rounded-lg border px-3 py-1.5 text-sm text-title outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 dark:bg-secondary py-2.5 text-sm text-title">
                    {msg.text}
                  </div>
                  {msg.note && <p className="text-xs text-muted-foreground">{msg.note}</p>}
                </div>
              ) : (
                <div key={msg.id} className="flex flex-col gap-2">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <SparkIcon />
                    {msg.model}
                  </p>
                  <p className="text-sm leading-6 text-title">
                    {msg.text}
                    {loading && msg.id === messages[messages.length - 1].id && (
                      <span aria-hidden className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary align-middle" />
                    )}
                  </p>
                  {!(loading && msg.id === messages[messages.length - 1].id) && (
                    <div className="flex items-center gap-0.5">
                      <button type="button" aria-label={copied === msg.id ? "Copied" : "Copy reply"} onClick={() => copy(msg)} className={actionClass}>
                        {copied === msg.id ? <span className="text-[11px] font-medium text-success">Copied</span> : <CopyIcon />}
                      </button>
                      <button
                        type="button"
                        aria-label="Good reply"
                        aria-pressed={msg.rating === "up"}
                        onClick={() => setMessages((m) => m.map((x) => (x.id === msg.id ? { ...x, rating: x.rating === "up" ? undefined : "up" } : x)))}
                        className={actionClass}
                      >
                        <ThumbUpIcon />
                      </button>
                      <button
                        type="button"
                        aria-label="Bad reply"
                        aria-pressed={msg.rating === "down"}
                        onClick={() => setMessages((m) => m.map((x) => (x.id === msg.id ? { ...x, rating: x.rating === "down" ? undefined : "down" } : x)))}
                        className={actionClass}
                      >
                        <ThumbDownIcon />
                      </button>
                      <button type="button" aria-label="Regenerate reply" onClick={() => regenerate(msg.id)} className={actionClass}>
                        <RefreshIcon />
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      <div className="border-t p-3">
        <PromptInput
          placeholder="Ask anything, or type / for commands"
          commands={commands}
          tools={tools}
          defaultTools={["web"]}
          models={models}
          loading={loading}
          onStop={stop}
          onSubmit={send}
          footer="AI can make mistakes. Check important information."
        />
      </div>
    </div>
  );
}
