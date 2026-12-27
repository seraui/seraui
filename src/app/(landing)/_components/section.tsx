import { cn } from '@/lib/utils';

type SectionProps = {
  /** The `#anchor` of the section. */
  id: string;
  title: string;
  description?: React.ReactNode;
  /** Sits beside the heading on wide screens, below it on phones. */
  action?: React.ReactNode;
  /** Grid classes. Puts the heading in a first column and `children` in the next. */
  columns?: string;
  /** Goes under the heading, in its column. Only useful with `columns`. */
  lead?: React.ReactNode;
  className?: string;
  headerClassName?: string;
  children: React.ReactNode;
};

/**
 * Shared width, spacing and heading for every homepage section. The heading is
 * always rendered here, so the section's accessible name cannot go missing.
 */
export const Section = ({
  id,
  title,
  description,
  action,
  columns,
  lead,
  className,
  headerClassName,
  children,
}: SectionProps) => {
  const titleId = `${id}-title`;
  const spacing = 'mb-8 sm:mb-10';

  const heading = (
    <div className={cn('max-w-2xl', !action && spacing, headerClassName)}>
      <h2
        id={titleId}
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

  const header = action ? (
    <div
      className={cn(
        'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between',
        spacing
      )}
    >
      {heading}
      {action}
    </div>
  ) : (
    heading
  );

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn('scroll-mt-14 py-14 sm:py-20', className)}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {columns ? (
          <div className={cn('grid', columns)}>
            <div className="min-w-0">
              {header}
              {lead}
            </div>
            {children}
          </div>
        ) : (
          <>
            {header}
            {lead}
            {children}
          </>
        )}
      </div>
    </section>
  );
};
