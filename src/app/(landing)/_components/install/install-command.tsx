import { useCopy } from '@/hooks/use-copy';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';
import { CopyIcon } from '../shared/copy-icon';

type InstallCommandProps = { name: RegistryName; className?: string };

/** Unlike the shared CopyCommand, this wraps on phones, so the component name is never cut off. */
export const InstallCommand = ({ name, className }: InstallCommandProps) => {
  const { copied, copy } = useCopy();
  const { installCommand } = getComponentReference(name);
  const file = `${name}.json`;

  return (
    <button
      type="button"
      onClick={() => copy(installCommand)}
      aria-label={`Copy command: ${installCommand}`}
      className={cn(
        'flex min-h-11 max-w-full cursor-pointer items-center gap-4 rounded-xl bg-foreground/[0.045] px-4 py-2.5 text-left font-mono text-[13px] leading-5 outline-none transition-[background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-foreground/50 motion-safe:active:scale-[0.985] [@media(hover:hover)]:hover:bg-foreground/[0.07]',
        className
      )}
    >
      <span className="min-w-0 flex-1 text-muted-foreground">
        {installCommand.slice(0, -file.length)}
        <wbr />
        <span className="whitespace-nowrap text-foreground">{file}</span>
      </span>
      <CopyIcon copied={copied} className="shrink-0 text-muted-foreground" />
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
};
