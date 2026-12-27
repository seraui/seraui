import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconClass =
  'col-start-1 row-start-1 size-4 transition-[opacity,scale,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:blur-none';
const hiddenClass = 'scale-90 opacity-0 blur-[2px]';

/** The copy icon, which cross-fades to a green check once `copied`. */
export const CopyIcon = ({
  copied,
  className,
}: {
  copied: boolean;
  className?: string;
}) => (
  <span aria-hidden="true" className={cn('grid', className)}>
    <Copy className={cn(iconClass, copied && hiddenClass)} />
    <Check
      className={cn(
        iconClass,
        'text-emerald-600 dark:text-emerald-400',
        !copied && hiddenClass
      )}
    />
  </span>
);
