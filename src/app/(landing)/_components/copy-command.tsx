'use client';

import { useCopy } from '@/hooks/use-copy';
import { cn } from '@/lib/utils';
import { CopyIcon } from './copy-icon';

export const CopyCommand = ({
  command,
  className,
}: {
  command: string;
  className?: string;
}) => {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(command)}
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
      <CopyIcon copied={copied} className="shrink-0 text-muted-foreground" />
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};
