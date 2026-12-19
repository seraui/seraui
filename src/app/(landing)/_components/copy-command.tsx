'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export const CopyCommand = ({ command }: { command: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy command: ${command}`}
      className="group flex items-center gap-3 max-w-full rounded-xl border border-border/60 bg-background/60 px-4 py-3 font-mono text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 backdrop-blur-sm transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
    >
      <span className="text-zinc-400 select-none">$</span>
      <span className="truncate">{command}</span>
      {copied ? (
        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
      ) : (
        <Copy className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-200" />
      )}
    </button>
  );
};
