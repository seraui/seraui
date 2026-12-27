'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCopy } from '@/hooks/use-copy';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import { CopyIcon } from '../shared/copy-icon';

const INSTALL_COMMAND = getComponentReference('hero').installCommand;

const pill =
  'relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium outline-none ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.97] active:duration-[160ms] motion-reduce:active:scale-100';

export const BrowseButton = () => (
  <Link
    href="/docs"
    className={cn(
      pill,
      'group bg-foreground pr-3.5 text-background',
      'shadow-[0_1px_2px_rgb(0_0_0/0.12),inset_0_1px_0_rgb(255_255_255/0.18)]',
      'transition-[transform,box-shadow,background-color] duration-200',
      'motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-[1.5px]',
      '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/92',
      '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.35),0_2px_6px_-1px_rgb(0_0_0/0.16),inset_0_1px_0_rgb(255_255_255/0.24)]',
      'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_26px_-8px_rgb(255_255_255/0.18),0_2px_6px_-1px_rgb(0_0_0/0.4),inset_0_1px_0_rgb(0_0_0/0.08)]'
    )}
  >
    <span>Browse components</span>
    <span
      aria-hidden="true"
      className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-background/14 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.06]"
    >
      <ArrowRight className="col-start-1 row-start-1 size-3.5 transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[150%]" />
      <ArrowRight className="col-start-1 row-start-1 size-3.5 -translate-x-[150%] transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:hidden motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0" />
    </span>
  </Link>
);

const labelClass =
  'col-start-1 row-start-1 text-center transition-[opacity,translate,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:blur-none';

export const CopyInstallButton = () => {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(INSTALL_COMMAND)}
      aria-label={`Copy install command: ${INSTALL_COMMAND}`}
      className={cn(
        pill,
        'group border border-foreground/12 bg-background/70 text-foreground backdrop-blur-md',
        'shadow-[0_1px_2px_rgb(0_0_0/0.04),inset_0_1px_0_rgb(255_255_255/0.6)] dark:shadow-[0_1px_2px_rgb(0_0_0/0.25),inset_0_1px_0_rgb(255_255_255/0.06)]',
        'transition-[transform,box-shadow,background-color,border-color] duration-200',
        'motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-[1.5px]',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/24',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background/95',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_8px_20px_-8px_rgb(0_0_0/0.14),0_2px_4px_-1px_rgb(0_0_0/0.06),inset_0_1px_0_rgb(255_255_255/0.8)]',
        'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-zinc-900/90',
        'dark:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.1)]'
      )}
    >
      <CopyIcon
        copied={copied}
        className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-px motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:-rotate-6"
      />
      {/* Both labels share one cell, so the button keeps its width. */}
      <span aria-hidden="true" className="grid">
        <span className={cn(labelClass, copied && '-translate-y-1.5 opacity-0 blur-[3px]')}>
          Copy install command
        </span>
        <span className={cn(labelClass, !copied && 'translate-y-1.5 opacity-0 blur-[3px]')}>
          Copied to clipboard
        </span>
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};
