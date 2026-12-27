import { cn } from '@/lib/utils';
import type { Theme } from './themes';

type ThemedProps = React.ComponentProps<'div'> & { theme: Theme };

/** Sets the shadcn variables, so every component inside takes the theme. */
export const Themed = ({ theme, className, ...props }: ThemedProps) => (
  <div
    className={cn(
      '[--fill:var(--theme-light)] [--primary-foreground:#fff] [--primary:var(--theme-light)] [--ring:var(--primary)] [--secondary:var(--muted)]',
      'dark:[--fill:var(--theme-dark-fill)] dark:[--primary-foreground:#0a0a0a] dark:[--primary:var(--theme-dark)]',
      className
    )}
    style={
      {
        '--theme-light': theme.light,
        '--theme-dark': theme.dark,
        '--theme-dark-fill': theme.darkFill ?? theme.light,
      } as React.CSSProperties
    }
    {...props}
  />
);
