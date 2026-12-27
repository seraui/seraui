import { cn } from '@/lib/utils';

type SectionProps = React.ComponentProps<'section'> & { id: string };

/** Shared width and spacing for every homepage section. */
export const Section = ({ id, className, children, ...props }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={cn('scroll-mt-14 py-14 sm:py-20', className)}
    {...props}
  >
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
  </section>
);

type SectionHeaderProps = {
  /** The same id as the section. */
  id: string;
  title: string;
  description?: React.ReactNode;
  className?: string;
};

export const SectionHeader = ({
  id,
  title,
  description,
  className,
}: SectionHeaderProps) => (
  <div className={cn('mb-8 max-w-2xl sm:mb-10', className)}>
    <h2
      id={`${id}-title`}
      className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-3 text-pretty text-base text-muted-foreground sm:text-lg">
        {description}
      </p>
    )}
  </div>
);
