'use client';

import { Button } from '@/app/docs/button/button';
import { NumberTicker } from '@/app/docs/ticker/ticker';
import { GitHubIcon } from '@/assets/icons/github';
import { useGitHubStats } from '@/hooks/use-github-stats';
import { Section } from './shared/section';

const repo = 'https://github.com/seraui/seraui';

export const OpenSource = () => {
  const { stars, contributors } = useGitHubStats();

  const facts = [
    { label: 'GitHub stars', value: <NumberTicker value={stars} duration={1200} /> },
    { label: 'contributors', value: <NumberTicker value={contributors} duration={1200} /> },
    { label: 'license, free for commercial work', value: 'MIT' },
  ];

  return (
    <Section
      id="open-source"
      title="Built in the open"
      description="Read the code, report a bug or send a component of your own."
      action={
        <Button asChild variant="outline" className="self-start sm:self-auto">
          <a href={repo} target="_blank" rel="noopener noreferrer">
            <GitHubIcon className="size-4 fill-current" />
            Star on GitHub
          </a>
        </Button>
      }
    >
      <dl className="grid gap-8 border-y py-8 sm:grid-cols-3 sm:gap-6 sm:py-10">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse gap-1">
            <dt className="text-muted-foreground">{fact.label}</dt>
            <dd className="text-5xl font-bold tracking-tight sm:text-6xl">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};
