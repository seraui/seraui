import Link from 'next/link';
import { ProcessingButton } from '@/app/docs/interactive-button/interactive-button';
import { Progress } from '@/app/docs/progress/progress';
import { Timeline, type TimelineItem } from '@/app/docs/timeline/timeline';
import { VolumeSlider } from '@/app/docs/volume-slider/volume-slider';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';

/** The component's name, linked to its docs page. */
const DocsLink = ({ name, className }: { name: RegistryName; className?: string }) => {
  const { href, title } = getComponentReference(name);
  return (
    <Link
      href={href}
      className={cn(
        'inline-block rounded-sm text-[13px] text-muted-foreground underline decoration-transparent underline-offset-4 outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-foreground/50 [@media(hover:hover)]:hover:text-foreground [@media(hover:hover)]:hover:decoration-current',
        className
      )}
    >
      {title}
    </Link>
  );
};

const release: TimelineItem[] = [
  { title: 'Design signed off', date: 'Monday', status: 'completed' },
  { title: 'Build finished', date: 'Wednesday', status: 'completed' },
  { title: 'Rolling out', date: 'Today', status: 'current' },
  { title: 'Announce', date: 'Friday', status: 'upcoming' },
];

const publish = () =>
  new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 1600));

export const ControlDemos = () => (
  <div className="space-y-11">
    <div className="space-y-3">
      {/* The site styles every range input's track. This slider draws its own. */}
      <VolumeSlider
        defaultValue={64}
        className="max-w-none [&_input::-moz-range-track]:bg-transparent! [&_input::-webkit-slider-runnable-track]:bg-none!"
      />
      <DocsLink name="volume-slider" />
    </div>
    <div className="space-y-3">
      <Progress value={72} label="Rollout" showValue />
      <DocsLink name="progress" />
    </div>
    <div className="flex flex-col items-start gap-3">
      <ProcessingButton
        onProcess={publish}
        processingLabel="Publishing"
        successLabel="Published"
      >
        Publish
      </ProcessingButton>
      <DocsLink name="interactive-button" />
    </div>
  </div>
);

export const TimelineDemo = () => (
  <>
    <Timeline
      variant="minimal"
      items={release}
      className="[&>li:last-child_[data-slot]]:pb-0"
    />
    <DocsLink name="timeline" className="mt-5" />
  </>
);
