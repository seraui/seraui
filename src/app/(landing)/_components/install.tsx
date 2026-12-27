import { CopyCommand } from './copy-command';
import { Section, SectionHeader } from './section';
import { ThemeDemo } from './theme-demo';

const points = [
  {
    title: 'The CLI you already use',
    text: 'Run shadcn add with a component URL. It installs the packages the component needs, too.',
  },
  {
    title: 'Your theme, from the start',
    text: 'Components read your shadcn variables, so colors and dark mode match without extra setup.',
  },
  {
    title: 'You own the code',
    text: 'The files are copied into your project. Change anything, with no wrapper package in the way.',
  },
];

export const Install = () => (
  <Section id="install">
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHeader
          id="install"
          title="Install in one command"
          className="mb-6 sm:mb-8"
        />
        <dl className="space-y-6">
          {points.map((point) => (
            <div key={point.title}>
              <dt className="font-medium">{point.title}</dt>
              <dd className="mt-1 text-pretty text-muted-foreground">
                {point.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="min-w-0 space-y-3">
        <ThemeDemo />
        <CopyCommand
          command="npx shadcn@latest add https://seraui.com/registry/radio-buttons.json"
          className="w-full"
        />
      </div>
    </div>
  </Section>
);
