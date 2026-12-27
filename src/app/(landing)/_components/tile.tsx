import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { OnScreen } from './on-screen';

type TileProps = {
  /** Component name, shown as the link to its docs. */
  name: string;
  href: string;
  className?: string;
  stageClassName?: string;
  children: React.ReactNode;
};

/** A live component with a link to its docs. The component stays usable, so only the caption is a link. */
export const Tile = ({
  name,
  href,
  className,
  stageClassName,
  children,
}: TileProps) => (
  <li
    className={cn(
      'flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card',
      className
    )}
  >
    <OnScreen
      className={cn(
        'relative flex min-h-44 flex-1 items-center justify-center overflow-hidden',
        stageClassName
      )}
    >
      {children}
    </OnScreen>
    <Link
      href={href}
      className="group relative z-10 flex items-center justify-between gap-2 rounded-b-2xl px-4 py-3 text-sm font-medium text-muted-foreground outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground"
    >
      {name}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none [@media(hover:hover)]:group-hover:translate-x-0.5"
      />
    </Link>
  </li>
);
