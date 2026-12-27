import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';
import { OnScreen } from './on-screen';

type TileProps = {
  /** Registry name. The caption shows the Component's title and links to its docs. */
  name: RegistryName;
  /** Colours set here cover the stage and the caption, so a tile is always one surface. */
  className?: string;
  style?: React.CSSProperties;
  stageClassName?: string;
  children: React.ReactNode;
};

/** A live component with a link to its docs. The component stays usable, so only the caption is a link. */
export const Tile = ({
  name,
  className,
  style,
  stageClassName,
  children,
}: TileProps) => {
  const { href, title } = getComponentReference(name);

  return (
    <li
      className={cn(
        'flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground',
        className
      )}
      style={style}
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
        className="group relative z-10 flex items-center justify-between gap-2 rounded-b-2xl px-4 py-3 text-sm font-medium text-current/70 outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current [@media(hover:hover)]:hover:text-current"
      >
        {title}
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
        />
      </Link>
    </li>
  );
};
