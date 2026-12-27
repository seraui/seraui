import { cn } from '@/lib/utils';
import { type Theme, themes } from './themes';

type ThemePickerProps = {
  theme: Theme;
  onPick: (theme: Theme) => void;
  className?: string;
};

/** A row of color dots. The selected dot has an outline in its own color. */
export const ThemePicker = ({ theme, onPick, className }: ThemePickerProps) => (
  <div role="group" aria-label="Theme color" className={cn('flex', className)}>
    {themes.map((t) => (
      <button
        key={t.name}
        type="button"
        aria-label={t.name}
        aria-pressed={t === theme}
        onClick={() => onPick(t)}
        className="group grid size-9 cursor-pointer place-items-center rounded-full outline-none [--dot:var(--dot-light)] focus-visible:ring-2 focus-visible:ring-foreground dark:[--dot:var(--dot-dark)]"
        style={
          { '--dot-light': t.light, '--dot-dark': t.dark } as React.CSSProperties
        }
      >
        <span
          className={cn(
            'size-4 rounded-full bg-[var(--dot)] ring-offset-[3px] ring-offset-background transition-[box-shadow,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-active:scale-90',
            t === theme && 'ring-2 ring-[var(--dot)]'
          )}
        />
      </button>
    ))}
  </div>
);
