'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const iconClass =
  'col-start-1 row-start-1 size-4 transition-[opacity,scale,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:blur-none';

export const CopyCommand = ({
  command,
  className,
}: {
  command: string;
  className?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      return; // The browser blocked the clipboard, so do not claim it was copied.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy command: ${command}`}
      className={cn(
        'group flex h-11 max-w-full cursor-pointer items-center gap-3 rounded-xl border bg-card px-4 font-mono text-xs text-foreground outline-none transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 sm:text-sm [@media(hover:hover)]:hover:border-foreground/25',
        className
      )}
    >
      <span aria-hidden="true" className="select-none text-muted-foreground">
        $
      </span>
      <span className="min-w-0 flex-1 truncate text-left">{command}</span>
      <span aria-hidden="true" className="grid shrink-0">
        <Copy
          className={cn(
            iconClass,
            'text-muted-foreground',
            copied && 'scale-90 opacity-0 blur-[2px]'
          )}
        />
        <Check
          className={cn(
            iconClass,
            'text-emerald-600 dark:text-emerald-400',
            !copied && 'scale-90 opacity-0 blur-[2px]'
          )}
        />
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};
